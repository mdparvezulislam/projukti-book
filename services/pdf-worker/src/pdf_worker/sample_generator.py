from __future__ import annotations

import io
import math
from pathlib import Path

from PIL import Image, ImageDraw
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas


def _make_diagram_image(kind: str) -> Image.Image:
    """Create a realistic high-resolution uncompressed-style diagram raster for compression benchmarking."""
    w, h = 1400, 760
    if kind == "bitonal":
        img = Image.new("L", (w, h), 255)
        draw = ImageDraw.Draw(img)
        for y in range(40, h - 40, 34):
            draw.line((50, y, w - 50, y), fill=220, width=1)
        draw.rectangle((80, 90, w - 80, h - 90), outline=0, width=6)
        draw.text((120, 130), "FORCE VECTOR / SCAN BENCHMARK SHEET (BITONAL 1-BIT CCITT G4)", fill=0)
        for i in range(12):
            x0 = 120 + i * 95
            draw.rectangle((x0, 220, x0 + 60, 620 - (i % 4) * 55), outline=0, width=4)
        return img

    img = Image.new("RGB", (w, h), (248, 250, 252))
    draw = ImageDraw.Draw(img)
    # Soft gradient background to stress JPEG compression meaningfully.
    for y in range(h):
        shade = int(244 - (y / h) * 28)
        draw.line((0, y, w, y), fill=(shade, shade + 4, 252))

    if kind == "inertia":
        draw.rectangle((220, 380, 1180, 440), fill=(51, 65, 85))
        draw.rounded_rectangle((460, 250, 940, 380), radius=18, fill=(14, 116, 144))
        draw.ellipse((510, 360, 590, 440), fill=(15, 23, 42))
        draw.ellipse((810, 360, 890, 440), fill=(15, 23, 42))
        draw.line((940, 315, 1150, 315), fill=(220, 38, 38), width=10)
        draw.polygon([(1180, 315), (1140, 290), (1140, 340)], fill=(220, 38, 38))
    elif kind == "projectile":
        draw.line((90, 640, 1310, 640), fill=(30, 41, 59), width=6)
        draw.line((90, 120, 90, 640), fill=(30, 41, 59), width=6)
        pts = []
        for i in range(60):
            t = i / 59.0
            x = 90 + t * 1160
            y = 640 - (4 * t * (1 - t)) * 460
            pts.append((x, y))
        draw.line(pts, fill=(13, 148, 136), width=10)
        for idx in (0, 15, 30, 45, 59):
            px, py = pts[idx]
            draw.ellipse((px - 14, py - 14, px + 14, py + 14), fill=(234, 88, 12))
    else:
        # Force & friction diagram
        draw.line((100, 520, 1300, 520), fill=(71, 85, 105), width=8)
        draw.rectangle((480, 320, 920, 520), fill=(29, 78, 216), outline=(15, 23, 42), width=6)
        draw.line((920, 420, 1220, 420), fill=(22, 163, 74), width=12)
        draw.polygon([(1250, 420), (1205, 390), (1205, 450)], fill=(22, 163, 74))
        draw.line((480, 480, 250, 480), fill=(220, 38, 38), width=12)
        draw.polygon([(220, 480), (265, 450), (265, 510)], fill=(220, 38, 38))
        # Subtle grid + angle arcs
        for x in range(100, 1320, 80):
            draw.line((x, 520, x - 24, 560), fill=(148, 163, 184), width=4)
        for deg in range(0, 360, 30):
            rad = math.radians(deg)
            draw.ellipse(
                (695 + math.cos(rad) * 40, 415 + math.sin(rad) * 40, 705 + math.cos(rad) * 40, 425 + math.sin(rad) * 40),
                fill=(255, 255, 255),
            )
    return img


def generate_sample_pdf(output_path: str | Path) -> Path:
    """
    Generate a 6-page structured textbook sample PDF aligned with `SAMPLE_CHAPTER`
    (Physics Class 9-10, Chapter 3: Force), complete with bookmarks/TOC,
    clickable internal links, vector text, color diagrams, and a 1-bit scan page.
    """
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(out), pagesize=A4)
    c.setTitle("NCTB Style Sample - Physics Class 9-10 Chapter 3: Force")
    c.setAuthor("bd-pdf-player Phase 0 Generator")
    width, height = A4

    pages = [
        (
            "Page 1 — Inertia & Newton's First Law",
            "Chapter 3: Force (Bol) | Class 9-10 Physics Sample",
            [
                "1.1 Concept of Inertia (Jorota):",
                "Every object continues in its state of rest or uniform motion in a straight line",
                "unless compelled by an external net force to change that state.",
                "Mass (m) is the quantitative measure of an object's inertia.",
                "",
                "Real-life examples:",
                "- Static inertia: A passenger lurches backward when a stationary bus accelerates.",
                "- Dynamic inertia: A passenger leans forward when a moving bus brakes suddenly.",
                "",
                "Citation anchor: MCQ-01 (Mass measures inertia), MCQ-10 (Dynamic inertia on braking).",
            ],
            "inertia",
            "ch03_p1",
        ),
        (
            "Page 2 — Momentum & Newton's Second Law",
            "Vector Quantities, Units & Acceleration",
            [
                "2.1 Linear Momentum (Bhorbeg):",
                "Momentum p = m * v  (SI unit: kg*m/s). It is a vector quantity along velocity.",
                "",
                "2.2 Newton's Second Law:",
                "The rate of change of momentum is proportional to the net applied force:",
                "  F = dp/dt = m * (v - u) / t = m * a",
                "  1 Newton (N) = 1 kg * m / s^2",
                "",
                "Worked Example: m = 5 kg, F = 20 N (frictionless) => a = 20 / 5 = 4 m/s^2.",
                "Citation anchor: MCQ-02 (F=ma), MCQ-03 (kg*m/s), Formulas F01 & F02.",
            ],
            "force",
            "ch03_p2",
        ),
        (
            "Page 3 — Newton's Third Law & Conservation of Momentum",
            "Action-Reaction Pairs & Collisions",
            [
                "3.1 Action and Reaction:",
                "For every action there is an equal and opposite reaction: F_12 = -F_21.",
                "Crucial rule: Action and reaction ALWAYS act on two DIFFERENT bodies,",
                "so they never cancel each other on a single object.",
                "",
                "3.2 Law of Conservation of Momentum:",
                "  m1*u1 + m2*u2 = m1*v1 + m2*v2   (when external net force = 0)",
                "",
                "Worked Example: 4 kg moving at 3 m/s sticks to stationary 2 kg:",
                "  (4*3 + 2*0) = (4 + 2) * v  =>  v = 12 / 6 = 2 m/s.",
                "Citation anchor: MCQ-04 (different bodies), MCQ-09 (2 m/s), Formula F03.",
            ],
            "force",
            "ch03_p3",
        ),
        (
            "Page 4 — Friction Force (Ghoroshon Bol)",
            "Static, Sliding, Rolling Friction & 2D Force Lab",
            [
                "4.1 Friction opposes motion or the tendency of motion:",
                "  f = mu * N = mu * m * g   (on a flat horizontal surface)",
                "",
                "4.2 Typical ordering of friction magnitudes:",
                "  Static friction > Sliding (kinetic) friction > Rolling friction",
                "",
                "Worked Example: m = 2 kg, mu = 0.25, g = 9.8 m/s^2 => f = 0.25 * 2 * 9.8 = 4.9 N.",
                "CQ-01 Box Example: m = 4 kg, mu = 0.25, F = 25 N => f = 9.8 N, F_net = 15.2 N, a = 3.8 m/s^2.",
                "Interactive Lab: Open 3D/Math Lab -> Mafs 2D Force Vector Simulator.",
                "Citation anchor: MCQ-05, MCQ-06, CQ-01, Formula F04.",
            ],
            "force",
            "ch03_p4",
        ),
        (
            "Page 5 — Projectile Motion & Impulse (Boler Ghaat)",
            "Range Optimization & 3D Trajectory Lab",
            [
                "5.1 Projectile Horizontal Range:",
                "  R = (v0^2 * sin(2 * theta)) / g",
                "  Maximum range occurs when sin(2*theta) = 1 => theta = 45 degrees.",
                "",
                "5.2 Impulse (J):",
                "  J = F * dt = m * (v - u)   (SI unit: N*s = kg*m/s)",
                "Worked Example: F = 10 N for dt = 0.5 s => J = 10 * 0.5 = 5 N*s.",
                "",
                "Interactive Lab: Open 3D/Math Lab -> Three.js 3D Projectile Simulator.",
                "Citation anchor: MCQ-07 (45 deg), MCQ-08 (5 N*s), Formulas F05 & F06.",
            ],
            "projectile",
            "ch03_p5",
        ),
        (
            "Page 6 — Scanned Sheet Benchmark (Monochrome CCITT G4)",
            "Phase 0 Compression Acceptance Reference Page",
            [
                "This page embeds a high-resolution bitonal-style line diagram to benchmark",
                "safe CCITT Group 4 compression without lossy JBIG2 character substitution.",
                "",
                "Mandatory Acceptance Criteria:",
                "  1. Output size <= Original size (fallback to original otherwise)",
                "  2. Page count, bookmarks/TOC, and clickable internal links preserved",
                "  3. Crisp legibility at 100% and 150% zoom for Bangla conjuncts & math symbols",
            ],
            "bitonal",
            "ch03_p6",
        ),
    ]

    for idx, (heading, subtitle, lines, diag_kind, bookmark_key) in enumerate(pages, start=1):
        c.bookmarkPage(bookmark_key)
        c.addOutlineEntry(heading, bookmark_key, level=0, closed=False)

        # Header banner
        c.setFillColor(HexColor("#0F172A"))
        c.rect(0, height - 86, width, 86, stroke=0, fill=1)
        c.setFillColor(HexColor("#14B8A6"))
        c.rect(0, height - 92, width, 6, stroke=0, fill=1)

        c.setFillColor(HexColor("#F8FAFC"))
        c.setFont("Helvetica-Bold", 17)
        c.drawString(42, height - 46, heading)
        c.setFillColor(HexColor("#CBD5E1"))
        c.setFont("Helvetica", 10.5)
        c.drawString(42, height - 68, subtitle)

        # Body text
        y = height - 134
        c.setFillColor(HexColor("#1E293B"))
        for line in lines:
            if not line:
                y -= 10
                continue
            font_name = "Helvetica-Bold" if (line.startswith(("1.", "2.", "3.", "4.", "5.")) or line.startswith("Citation")) else "Helvetica"
            c.setFont(font_name, 11)
            c.drawString(42, y, line)
            y -= 18

        # Embed high-resolution uncompressed-style PNG raster diagram for realistic compression bench
        img = _make_diagram_image(diag_kind)
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        buf.seek(0)
        c.drawImage(ImageReader(buf), 42, 118, width=width - 84, height=270, preserveAspectRatio=True)

        # Clickable internal navigation link at footer
        c.setStrokeColor(HexColor("#E2E8F0"))
        c.line(42, 68, width - 42, 68)
        c.setFillColor(HexColor("#0F766E"))
        c.setFont("Helvetica-Bold", 10)
        target_key = f"ch03_p{1 if idx == len(pages) else idx + 1}"
        link_label = "Back to Page 1 ->" if idx == len(pages) else f"Next: Page {idx + 1} ->"
        c.drawString(42, 46, link_label)
        c.linkRect("", target_key, (40, 38, 175, 60), relative=0)

        c.setFillColor(HexColor("#64748B"))
        c.setFont("Helvetica", 9.5)
        c.drawRightString(width - 42, 46, f"bd-pdf-player sample | Page {idx} / {len(pages)}")
        c.showPage()

    c.save()
    return out
