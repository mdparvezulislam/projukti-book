# Project Instructions — প্রযুক্তি বুক (`bd-pdf-player`)

Before adding, editing, or reviewing ANY subject, chapter, question, answer, diagram, or UI screen in this repository, **always read and follow [`docs/CONTENT_RULES.md`](./docs/CONTENT_RULES.md)** in full.

Key non-negotiables:
- Ground every topic, example, and `pdf_page` citation in the real NCTB textbook (`data/nctb-packs/*.db` or supplied PDF).
- Never write short/stub answers for 5-mark (`broad_questions`) items: always include `intro_bn`, 4–6 explained `points_bn` with real examples, and `conclusion_bn`.
- Pair every chapter with a directly relevant interactive SVG/3D diagram (with a `.rethink-tsk` challenge), comparison table, short questions (`<details>`), MCQs (`i, ii, iii` board style included), and full-clarity Bangla typography (`Hind Siliguri` + `Noto Sans Bengali` + `Anek Bangla`).
- Keep natural Bangladeshi Bangla neural TTS (`/api/tts/speak` → `bn-BD-NabanitaNeural` / `bn-BD-PradeepNeural`) wired across cards.
- Verify with `pnpm --filter @bd-pdf/schema test`, `uv run --directory apps/api pytest -v`, and `pnpm --filter @bd-pdf/web-mobile build && pnpm --filter @bd-pdf/web-mobile build:capacitor`.
