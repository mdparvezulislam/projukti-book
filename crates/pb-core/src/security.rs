/// Automatically redacts API keys, tokens, and secrets before writing logs or returning errors.
pub fn redact_secrets(input: &str) -> String {
    let mut out = input.to_string();
    for env_key in [
        "GEMINI_API_KEY",
        "ADMIN_API_KEY",
        "TELEGRAM_BOT_TOKEN",
        "ELEVENLABS_API_KEY",
        "CLOUDFLARE_R2_SECRET_ACCESS_KEY",
    ] {
        if let Ok(secret) = std::env::var(env_key) {
            if secret.len() >= 6 {
                out = out.replace(&secret, &format!("[REDACTED:{env_key}]"));
            }
        }
    }
    // Redact Google AIza* keys defensively even if not in current env.
    while let Some(idx) = out.find("AIza") {
        let rest = &out[idx..];
        let end = rest
            .find(|c: char| !(c.is_ascii_alphanumeric() || c == '_' || c == '-'))
            .unwrap_or(rest.len());
        if end >= 20 {
            out.replace_range(idx..idx + end, "[REDACTED:GOOGLE_API_KEY]");
        } else {
            break;
        }
    }
    out
}
