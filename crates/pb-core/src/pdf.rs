use anyhow::{bail, Context, Result};
use serde::Serialize;
use sha2::{Digest, Sha256};
use std::fs;
use std::path::Path;
use std::process::Command;

#[derive(Debug, Clone, Copy, Serialize)]
#[serde(rename_all = "kebab-case")]
pub enum CompressionProfile {
    Original,
    Balanced,
    UltraLite,
}

impl CompressionProfile {
    pub fn parse(raw: &str) -> Result<Self> {
        match raw.trim().to_ascii_lowercase().as_str() {
            "original" => Ok(Self::Original),
            "balanced" => Ok(Self::Balanced),
            "ultra-lite" | "ultralite" | "lite" => Ok(Self::UltraLite),
            other => bail!("Unknown compression profile '{other}' (use: original | balanced | ultra-lite)"),
        }
    }
}

#[derive(Debug, Clone, Serialize)]
pub struct PdfCompressReport {
    pub input_path: String,
    pub output_path: String,
    pub profile: CompressionProfile,
    pub input_bytes: u64,
    pub output_bytes: u64,
    pub saved_pct: f64,
    pub kept_original: bool,
    pub page_count: usize,
    pub sha256: String,
    pub tool_used: String,
}

pub fn file_sha256(path: &Path) -> Result<String> {
    let bytes = fs::read(path)?;
    let mut hasher = Sha256::new();
    hasher.update(&bytes);
    Ok(hex::encode(hasher.finalize()))
}

pub fn count_pdf_pages_qpdf(path: &Path) -> Result<usize> {
    let out = Command::new("qpdf")
        .arg("--show-npages")
        .arg(path)
        .output()
        .context("qpdf is required to inspect PDF page count")?;
    if !out.status.success() {
        bail!(
            "qpdf --show-npages failed: {}",
            String::from_utf8_lossy(&out.stderr)
        );
    }
    let text = String::from_utf8_lossy(&out.stdout);
    let pages: usize = text
        .trim()
        .parse()
        .with_context(|| format!("Unexpected qpdf page count output: '{text}'"))?;
    Ok(pages)
}

/// Compresses a PDF using local `qpdf` (Original) or `gs` -> `qpdf --linearize` (Balanced/UltraLite).
/// Enforces the non-negotiable acceptance rule: output is NEVER larger than the original!
pub fn compress_pdf(
    input: &Path,
    output: &Path,
    profile: CompressionProfile,
    tmp_dir: &Path,
) -> Result<PdfCompressReport> {
    if !input.exists() {
        bail!("Input PDF does not exist: '{}'", input.display());
    }
    if let Some(parent) = output.parent() {
        fs::create_dir_all(parent)?;
    }
    fs::create_dir_all(tmp_dir)?;

    let input_bytes = fs::metadata(input)?.len();
    let page_count = count_pdf_pages_qpdf(input).unwrap_or(0);
    let tmp_out = tmp_dir.join(format!("pb_{}.pdf", std::process::id()));

    let tool_used = match profile {
        CompressionProfile::Original => {
            let st = Command::new("qpdf")
                .args(["--object-streams=generate", "--linearize"])
                .arg(input)
                .arg(&tmp_out)
                .status()
                .context("Failed to execute qpdf")?;
            if !st.success() {
                bail!("qpdf linearization failed");
            }
            "qpdf-linearize"
        }
        CompressionProfile::Balanced | CompressionProfile::UltraLite => {
            let (dpi, quality) = match profile {
                CompressionProfile::Balanced => ("150", "/ebook"),
                CompressionProfile::UltraLite => ("105", "/screen"),
                _ => unreachable!(),
            };
            let gs_tmp = tmp_dir.join(format!("pb_gs_{}.pdf", std::process::id()));
            let gs_status = Command::new("gs")
                .args([
                    "-sDEVICE=pdfwrite",
                    "-dCompatibilityLevel=1.5",
                    &format!("-dPDFSETTINGS={quality}"),
                    "-dNOPAUSE",
                    "-dQUIET",
                    "-dBATCH",
                    "-dDownsampleColorImages=true",
                    "-dColorImageDownsampleType=/Bicubic",
                    &format!("-dColorImageResolution={dpi}"),
                    "-dDownsampleGrayImages=true",
                    &format!("-dGrayImageResolution={dpi}"),
                    &format!("-sOutputFile={}", gs_tmp.display()),
                ])
                .arg(input)
                .status()
                .context("Failed to execute Ghostscript (gs)")?;
            if !gs_status.success() {
                let _ = fs::remove_file(&gs_tmp);
                bail!("Ghostscript compression failed");
            }
            let qpdf_status = Command::new("qpdf")
                .args(["--object-streams=generate", "--linearize"])
                .arg(&gs_tmp)
                .arg(&tmp_out)
                .status();
            let _ = fs::remove_file(&gs_tmp);
            if !matches!(qpdf_status, Ok(s) if s.success()) {
                bail!("qpdf post-optimization failed");
            }
            if matches!(profile, CompressionProfile::Balanced) {
                "gs-150dpi+qpdf"
            } else {
                "gs-105dpi+qpdf"
            }
        }
    };

    let cand_bytes = fs::metadata(&tmp_out)?.len();
    let kept_original = cand_bytes >= input_bytes;
    if kept_original {
        fs::copy(input, output)?;
        let _ = fs::remove_file(&tmp_out);
    } else {
        fs::copy(&tmp_out, output)?;
        let _ = fs::remove_file(&tmp_out);
    }

    let output_bytes = fs::metadata(output)?.len();
    let saved_pct = if input_bytes > 0 {
        ((input_bytes.saturating_sub(output_bytes)) as f64 / input_bytes as f64) * 100.0
    } else {
        0.0
    };

    Ok(PdfCompressReport {
        input_path: input.to_string_lossy().to_string(),
        output_path: output.to_string_lossy().to_string(),
        profile,
        input_bytes,
        output_bytes,
        saved_pct,
        kept_original,
        page_count,
        sha256: file_sha256(output)?,
        tool_used: tool_used.to_string(),
    })
}
