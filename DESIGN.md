# Design System Specification — প্রযুক্তি বুক (`bd-pdf-player`)

> Authoritative design system specification codified from `apps/web-mobile/src/index.css`, `apps/web-mobile/src/lib/subjectTheme.ts`, and `design-taste-frontend` / `design-system-analysis` audits.

---

## 1. Brand & Aesthetic Direction
- **Identity**: Editorial interactive Bengali textbook & offline-first study companion (`প্রযুক্তি বুক`).
- **Mood**: Warm paper, calm ink, zero clutter, classroom-legible Bengali typography.
- **Surface Mode**: **Read & Operate** (long-form textbook reading + quick interactive labs/quizzes).
- **Desktop vs Mobile Philosophy**:
  - **Desktop (`>= 1024px`)**: Full editorial split-view textbook reader (`porashona.bd` inspired airmail strip, postage stamp chapter badge, spacious multi-column cards, resizable PDF + Guide split).
  - **Mobile (`< 640px`, strictly verified at `390×844` & `320×640`)**: **Calm, single-surface native reader** (Eco Family inspired). No stacked chrome strips, no diagonal barber stripes, no nested double/triple borders, no floating pill overlapping text, generous reading surface immediately above the fold.

---

## 2. Color System

### Light Mode (Warm Editorial Paper — Default)
| Token | Value | Role |
|---|---|---|
| `--surface-page` (`--pb-paper`) | `#fbf6ea` | Page ground (warm textbook paper) |
| `--surface-card` (`--pb-card`) | `#fffdf7` | Elevated reading surface / cards |
| `--surface-subtle` (`--pb-wash`) | `#f3ecd9` | Quiet tone-step well / hover / inactive tab |
| `--ink-primary` (`--pb-ink`) | `#1d2a44` | Primary text, headings, primary action fill |
| `--ink-secondary` (`--pb-ink2`) | `#47546e` | Secondary labels, captions, meta (passes >= 4.5:1 on paper & card) |
| `--border-hairline` (`--pb-line`) | `#cdbf9f` | Desktop structural borders |
| `--border-quiet` | `rgba(29, 42, 68, 0.12)` | Mobile & quiet panel dividers (1.15–1.3:1 whisper) |
| `--pb-line2` | `#e6dcc3` | Inner row rules |
| `--accent` (`--pb-teal`) | `#0f7a6c` | Primary interactive accent |
| `--accent-hover` | `#0b5d52` | Pressed / hover accent |
| `--accent-soft` | `#e5f4ec` | Active nav pill & soft confirmation tint |
| `--accent-ink` | `#0f5449` | High-contrast text on `--accent-soft` |
| `--pb-blue` | `#1f4f9c` | Textbook equation / citation / section badge |
| `--pb-red` | `#c0352b` | Reading progress bar & alert accent |
| `--warn-bg` / `--warn-ink` | `#fbf0d8` / `#a8690a` | Tips, offline/storage cautions |
| `--danger-bg` / `--danger-ink` | `#fcebe7` / `#9c2a21` | Wrong answers, destructive actions |
| `--pb-ok` / `--pb-okbg` | `#17694a` / `#e5f4ec` | Mastered concept / correct MCQ |

### Dark Mode (`.dark`)
| Token | Value | Role |
|---|---|---|
| `--surface-page` | `#0b1116` | Page ground |
| `--surface-card` | `#121a22` | Card / panel surface |
| `--surface-subtle` | `#1b2631` | Tone-step well |
| `--ink-primary` | `#f1f5f9` | Primary text |
| `--ink-secondary` | `#94a3b8` | Secondary text (verify >= 4.5:1) |
| `--border-hairline` | `#243240` | Quiet hairline divider |
| `--accent` | `#2dd4bf` | Interactive accent |
| `--accent-soft` / `--accent-ink` | `#113836` / `#99f6e4` | Active nav pill |

### Subject Accent Worlds (`data-subject`)
> Used cleanly as **accent highlights, thin left stripes, and desktop hero washes** — never as screaming full-screen backgrounds on mobile cards.

| Subject | `--subj-hot` (Light) | `--subj-wall` (Desktop hero / swatch) | `--subj-pale` (Tint) |
|---|---|---|---|
| `science` | `#0f7a6c` | `#fbf6ea` | `#f3ecd9` |
| `math` | `#c2410c` | `#ffbfa6` | `#fff1eb` |
| `bangla` | `#b45309` | `#fde68a` | `#fffbeb` |
| `english` | `#0369a1` | `#bae6fd` | `#f0f9ff` |
| `bgs` | `#1e40af` *(updated from `#6d28d9` violet)* | `#c7d9f8` | `#eff4fd` |
| `islam` | `#0f766e` | `#99f6e4` | `#f0fdf9` |
| `biology` | `#a8124a` | `#f4bccd` | `#fdedf2` |
| `physics` | `#a16207` | `#ffd84a` | `#fff9db` |

> **Governance note**: Removed violet/indigo (`#6d28d9`, `bg-violet-100`) to eliminate AI-generated palette tells. BGS uses heritage royal cobalt (`#1e40af` / `#c7d9f8`), and CQ `(ঘ)` 4-mark badge uses deep teal/blue (`bg-blue-100 text-blue-900` or `--pb-blue` tint).

---

## 3. Typography
- **Body Font**: `Noto Sans Bengali`, fallback `Hind Siliguri`, `system-ui`, `sans-serif`.
- **Display Font**: `Hind Siliguri` / `Anek Bangla` (`700`–`800` for headings & big stats only).
- **Monospace**: **Banned outside literal code blocks**. Section numbers & page counts use body font with `font-variant-numeric: tabular-nums`.
- **Hard Floor**: **Zero UI text below `11px`**.
  - Mobile body: `15px` (`line-height: 1.72`)
  - Meta / chips / nav labels: `11px`–`12px`
  - Controls / row titles: `13px`–`15px`
  - Page `<h1>` (always present on screen!): `20px`–`24px` (mobile), `26px`–`30px` (desktop)
  - Section headings: `18px`–`22px`
- **Bangla Clarity**: `text-rendering: optimizeLegibility`, `-webkit-font-smoothing: antialiased`, `overflow-wrap: break-word`.

---

## 4. Spacing, Layout & Mobile Viewport Matrix
- **Base Unit**: `4px` scale (`4, 8, 12, 16, 20, 24`).
- **Outer Margins**:
  - Mobile (`320px–639px`): **`16px` (`px-4`) text margin** — zero text touching screen edge (`>= 12px` rule). Full-bleed bands stretch edge-to-edge while text respects `px-4`.
  - Tablet (`640px–1023px`): `px-5` (`20px`).
  - Desktop (`>= 1024px`): `px-6`–`px-8`, collapsible `236px` TOC sidebar + fluid split/full-width reader.
- **Touch Targets**: Minimum `44×44px` on `pointer: coarse` for primary nav and action controls; `>= 36px` compact inline icons.
- **Mobile Above-the-Fold Rule (`390×844`)**:
  - Header height: `48px` (single clean row: logo/book switcher, TOC icon, Search icon — dark mode & settings neatly accessible without crowding!).
  - Compact chapter title + progress line + mode tabs **must all fit inside the top 200px**, so the student sees the **interactive lab AND/OR first lesson concept** immediately without scrolling past stacked chrome!
  - Bottom Navigation: `5` concise items (`পড়ুন`, `গাইড`, `পরীক্ষা`, `3D ল্যাব`, `বইসমূহ`) with Material 3 soft pill active state (`--accent-soft`). **AI Tutor opens from the top bar (or clean inline button)** — never as a floating green pill covering reading cards!

---

## 5. Shape, Borders & Elevation (Unified!)
- **Strict Radius Discipline** (no mixing `0px` sharp boxes with `16px` cards!):
  - Panels / Cards: `12px` (`rounded-xl`) — flat on mobile where full-bleed.
  - Controls / Buttons / Inputs / Selects: `8px` (`rounded-lg`).
  - Pills / Status chips / Active nav indicator: `9999px` (`rounded-full`).
- **Separation Rule ("Tone step OR quiet 1px border, never both + never shadow at rest")**:
  - Cards at rest: **no drop shadows**, **no `5px 5px 0` hard offset shadows on mobile**. Separate via `--surface-card` vs `--surface-subtle` tone step or whisper `1px solid var(--border-quiet)`.
  - True floating overlays only (`<dialog>`, toast, popover): `box-shadow: 0 20px 50px rgba(2, 6, 23, 0.24)`.
  - **Max nesting depth of bordered boxes on mobile: 1** (never border inside border inside border!).
- **Decorative Stripe Rule**:
  - Diagonal airmail stripe (`--pb-stripe`) & rotated postage stamp remain a **desktop editorial signature (`sm:`)** and are **hidden on mobile (`< 640px`)** to keep the phone reading surface razor-clean and calm.

---

## 6. Component Inventory & Divergence Log (Fixed in Current Pass)
| Issue Found in Audit | Location | Resolution |
|---|---|---|
| Stacked mobile chrome (~340px+ before content) | `App.tsx`, `GuidePanel.tsx` | Collapse header icons; hide postal navy strip, airmail stripes, & rotated stamp on `< sm`; compact title + underline mode tabs |
| Floating `AI` pill overlapping text & cards | `App.tsx` | Move AI Tutor button to header (always reachable, zero overlap on mobile/tablet!) |
| Double/triple nested borders in interactive labs | `GuidePanel.tsx`, `ScienceSvgDiagrams.tsx`, `index.css` | Flatten `.pb-panel` on mobile (`border-0`, no stripe, no shadow); use flat tone steps inside `HabitatComparisonLab` |
| Missing `<h1>` on screen | `GuidePanel.tsx`, `LibraryPanel.tsx`, `App.tsx` | Promote active chapter / view title to semantic `<h1>` |
| `181` text nodes `< 11px` | `App.tsx`, `GuidePanel.tsx`, `LibraryPanel.tsx` | Raise `text-[10px]` / `text-[10.5px]` to `text-[11px]`–`text-xs` |
| Edge-hugging text (`10px` from left on `390px`) | `GuidePanel.tsx` | Standardize horizontal padding to `px-4` (`16px`) on mobile |
| Violet/indigo accents (`bg-violet-100`, `#6d28d9`) | `GuidePanel.tsx`, `index.css`, `subjectTheme.ts` | Replace with heritage cobalt `#1e40af` / `#eff4fd` |
| Emoji used in UI chrome (`✓`, `⚠`, `✅`, `🔊`, `★`, `⛰`, `🌾`, `🌊`, `🌿`) | `GuidePanel.tsx`, `LibraryPanel.tsx`, `ScienceFinalSvgs.tsx`, `subjectTheme.ts` | Replace with crisp `lucide-react` outline icons or clean text labels |
| Unreadable contrast (`1.2:1`) on `LandformsSvg` dark-band buttons | `ScienceFinalSvgs.tsx` | Explicitly set light text on dark active/inactive buttons |
| Mixed radii (`0px`, `10px`, `12px`, `16px`) | `GuidePanel.tsx`, `index.css` | Unify to `12px` panels, `8px` controls, `9999px` pills |
| Loud full-saturation library shelf cards on mobile | `LibraryPanel.tsx` | Clean editorial card list on mobile with crisp subject color bar + subtle tint, concise metadata, zero boilerplate subtitle repetition |
