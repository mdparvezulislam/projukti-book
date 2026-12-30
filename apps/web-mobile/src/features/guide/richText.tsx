import type { ReactNode } from "react";

export type ConceptCardKind = "default" | "def" | "worked" | "err" | "tip" | "formula";

export interface SplitConceptResult {
  head: string | null;
  body: string;
  kind: ConceptCardKind;
}

const stripOuterStars = (s: string) => s.replace(/^\*+|\*+$/g, "").replace(/\*\*/g, "").trim();

const stripLeadingEmoji = (s: string) =>
  s.replace(/^(?:⚠️?|💡|✨|📌|🔑|🎯|🧮|📐|📊)\s*/u, "").trim();

/**
 * Cleanly splits a summary point into heading + body without EVER slicing inside `**...**`!
 * Also classifies the card semantically so Math & Science cards adopt porashona.bd styling.
 */
export function splitConceptPoint(raw: string): SplitConceptResult {
  const s = raw.trim();
  let head: string | null = null;
  let body = s;

  // Pattern 1: **Title:** body   (colon INSIDE bold)
  const m1 = s.match(/^\*\*([^*]+?)\s*:\s*\*\*\s*(.*)$/s);
  // Pattern 2: **Title**: body   (colon OUTSIDE bold)
  const m2 = !m1 ? s.match(/^\*\*([^*]+?)\*\*\s*:\s*(.*)$/s) : null;
  // Pattern 3: Plain short heading: body (no leading `**` or backtick)
  const m3 =
    !m1 && !m2 && !s.startsWith("`")
      ? s.match(/^([^\n:`*]{2,42}):\s+(.*)$/s)
      : null;

  if (m1) {
    head = stripOuterStars(m1[1]!);
    body = m1[2]!.trim();
  } else if (m2) {
    head = stripOuterStars(m2[1]!);
    body = m2[2]!.trim();
  } else if (m3) {
    head = stripOuterStars(m3[1]!);
    body = m3[2]!.trim();
  }

  // Strip stray leading unbalanced `**` at start of body
  body = body.replace(/^\*\*\s+/, "");
  const cleanHead = head ? stripLeadingEmoji(head).replace(/`/g, "") : null;

  let kind: ConceptCardKind = "default";
  if (cleanHead) {
    if (cleanHead.includes("সাধারণ ভুল") || (head && head.includes("⚠"))) {
      kind = "err";
    } else if (
      cleanHead.includes("পরীক্ষার টিপ") ||
      cleanHead.includes("মনে রাখো") ||
      cleanHead.includes("টিপ") ||
      (head && head.includes("💡"))
    ) {
      kind = "tip";
    } else if (
      cleanHead.includes("উদাহরণ") ||
      cleanHead.includes("দেওয়া আছে") ||
      cleanHead.includes("গল্প") ||
      cleanHead.includes("সমাধান")
    ) {
      kind = "worked";
    } else if (
      cleanHead.includes("কাকে বলে") ||
      cleanHead.includes("সংজ্ঞা") ||
      cleanHead.endsWith("কী")
    ) {
      kind = "def";
    } else if (cleanHead.includes("মূল সূত্র") || cleanHead.includes("সূত্র")) {
      kind = "formula";
    }
  }

  return { head: cleanHead, body, kind };
}

/**
 * Renders a stacked textbook fraction with crisp Bengali (or English) numerals!
 * Example: renderFraction("১৭", "৫") => stacked ১৭ / bar / ৫
 */
function StackedFraction({ num, den }: { num: string; den: string }) {
  return (
    <span className="bn-frac" aria-label={`${num} বাই ${den}`}>
      <span className="bn-frac-num">{num.replace(/^\(|\)$/g, "")}</span>
      <span className="bn-frac-bar" aria-hidden="true" />
      <span className="bn-frac-den">{den.replace(/^\(|\)$/g, "")}</span>
    </span>
  );
}

/**
 * Converts a math token string (from inside `` `...` ``) into textbook-grade math JSX
 * with stacked fractions, spaced operators (`=`, `×`, `÷`, `−`, `+`, `→`), and zero raw slashes!
 */
export function renderMathExpr(expr: string, keyPrefix = "m"): ReactNode[] {
  const cleaned = expr.trim().replace(/\*\*/g, "");
  // Split while preserving fractions like (৪৫+২৮)/১২, ১৭/৫, বা ১০/১০০ (skip dates or literal words if ambiguous)
  const fracRe =
    /(\([^()]+\)\s*\/\s*[০-৯0-9a-zA-Z]+|[০-৯0-9a-zA-Z÷×+]+\s*\/\s*[০-৯0-9a-zA-Z÷×+]+)/g;
  const parts = cleaned.split(fracRe);
  const out: ReactNode[] = [];
  parts.forEach((part, idx) => {
    if (!part) return;
    if (fracRe.test(part)) {
      fracRe.lastIndex = 0;
      const slash = part.indexOf("/");
      const n = part.slice(0, slash).trim();
      const d = part.slice(slash + 1).trim();
      // Keep simple fraction words like `১০/১০০ দিয়ে` non-stacked only if huge prose, otherwise stack!
      if (n.length <= 14 && d.length <= 10) {
        out.push(<StackedFraction key={`${keyPrefix}-f-${idx}`} num={n} den={d} />);
        return;
      }
    }
    fracRe.lastIndex = 0;
    // Polish operator spacing gently for textbook clarity
    const spaced = part
      .replace(/\s*=\s*/g, " = ")
      .replace(/\s*×\s*/g, " × ")
      .replace(/\s*÷\s*/g, " ÷ ")
      .replace(/\s*→\s*/g, " → ")
      .replace(/\s*≥\s*/g, " ≥ ")
      .replace(/\s*≤\s*/g, " ≤ ")
      .replace(/\s*<\s*/g, " < ")
      .replace(/\s*>\s*/g, " > ")
      .replace(/\s+/g, " ");
    out.push(<span key={`${keyPrefix}-t-${idx}`}>{spaced}</span>);
  });
  return out;
}

/**
 * Renders plain prose that may contain standalone Bengali mixed/simple fractions
 * like `৩ ৩/৪`, `১৭/৫`, `২/৩` as real textbook stacked fractions!
 */
function renderTextWithFractions(text: string, isMath: boolean, keyPrefix: string): ReactNode {
  if (!isMath) {
    return text.replace(/\*\*/g, "").replace(/`/g, "");
  }
  const clean = text.replace(/\*\*/g, "").replace(/`/g, "");
  // Match simple Bengali digit fractions `১৭/৫` or `১৫÷১৫` — avoid splitting `পৃ. ১০/১২` or `১/২/৩`
  const fracRe = /([০-৯0-9]+\/[০-৯0-9]+)/g;
  const parts = clean.split(fracRe);
  if (parts.length === 1) return clean;
  return parts.map((p, i) => {
    if (/^[০-৯0-9]+\/[০-৯0-9]+$/.test(p)) {
      // Avoid stacking dates/page ranges like 10/100 only when clearly a page ratio? Actually in Math 5 10/100 IS a fraction!
      const [num, den] = p.split("/");
      if (num && den && num.length <= 4 && den.length <= 4) {
        return <StackedFraction key={`${keyPrefix}-pf-${i}`} num={num} den={den} />;
      }
    }
    return <span key={`${keyPrefix}-pt-${i}`}>{p}</span>;
  });
}

/**
 * Universal rich inline renderer — handles:
 *  - `**bold**` (even when nested with backticks `` **`...`** ``!)
 *  - `` `math expr` `` (rendered as crisp `.math-chip` pill OR stacked fractions!)
 *  - Inline Bengali fractions in Math books
 *  - Strips ANY leftover orphan `**` or `` ` `` so raw markdown NEVER leaks!
 */
export function renderRichInline(
  text: string,
  opts: { isMath?: boolean; keyPrefix?: string } = {}
): ReactNode {
  const { isMath = false, keyPrefix = "r" } = opts;
  if (!text) return null;

  // Tokenize **`...`** | **...** | `...` | *italic*
  const tokenRe = /(\*\*`[^`]+`\*\*|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRe);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**`") && part.endsWith("`**") && part.length > 6) {
      const inner = part.slice(3, -3);
      return (
        <span key={`${keyPrefix}-${idx}`} className="math-chip math-chip-strong">
          {renderMathExpr(inner, `${keyPrefix}-${idx}`)}
        </span>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const inner = part.slice(1, -1);
      return (
        <span key={`${keyPrefix}-${idx}`} className="math-chip">
          {renderMathExpr(inner, `${keyPrefix}-${idx}`)}
        </span>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2);
      // Support backticks nested inside bold prose (e.g. **মোট `৭৫` টাকা**)
      if (inner.includes("`")) {
        return (
          <strong key={`${keyPrefix}-${idx}`} className="font-bold text-[var(--ink-primary)]">
            {renderRichInline(inner, { isMath, keyPrefix: `${keyPrefix}-b${idx}` })}
          </strong>
        );
      }
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-bold text-[var(--ink-primary)]">
          {renderTextWithFractions(inner, isMath, `${keyPrefix}-b${idx}`)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      const inner = part.slice(1, -1);
      return (
        <em key={`${keyPrefix}-${idx}`} className="italic">
          {renderTextWithFractions(inner, isMath, `${keyPrefix}-i${idx}`)}
        </em>
      );
    }
    return (
      <span key={`${keyPrefix}-${idx}`}>
        {renderTextWithFractions(part, isMath, `${keyPrefix}-p${idx}`)}
      </span>
    );
  });
}

/**
 * For Math 5 concept cards: renders text AND lifts standalone equations (containing `=` or `÷`/`×` inside backticks
 * when >= 12 chars) into a crisp centered `.pb-eq` textbook equation strip!
 */
export function renderMathStructuredBody(
  body: string,
  isMath: boolean,
  kind: ConceptCardKind = "default"
): ReactNode {
  if (!isMath) return renderRichInline(body, { isMath: false });

  // Lift prominent backticked equation (with `=`) ONLY when it is NOT wrapped inside parentheses like `(যেমন ...)`
  const eqMatches = [...body.matchAll(/`([^`]*=[^`]*)`/g)].filter((m) => {
    const inner = m[1]!.trim();
    if (inner.length < 8 || inner.length > 72) return false;
    const prefix = body.slice(0, m.index!);
    const openParens = (prefix.match(/\(/g) ?? []).length;
    const closeParens = (prefix.match(/\)/g) ?? []).length;
    // Skip equations tucked inside unclosed `(...)` so we never orphan a closing `)`
    if (openParens > closeParens) return false;
    return true;
  });
  const shouldLiftFirst =
    eqMatches.length === 1 || (eqMatches.length > 1 && kind === "formula");
  if (shouldLiftFirst && eqMatches[0]) {
    const eq = eqMatches[0]![1]!.trim();
    const rawStart = eqMatches[0]!.index!;
    const rawEnd = rawStart + eqMatches[0]![0].length;
    const before = body
      .slice(0, rawStart)
      .replace(/^\*\*|\*\*$/g, "")
      .trim();
    const after = body
      .slice(rawEnd)
      .replace(/^\*\*|\*\*$/g, "")
      .replace(/^[।,;\s]+/, "")
      .trim();
    return (
      <div className="space-y-2">
        {before && <p className="m-0">{renderRichInline(before, { isMath: true, keyPrefix: "pre" })}</p>}
        <div className="pb-eq">
          <div className="pb-eq-inner">{renderMathExpr(eq, "eq")}</div>
        </div>
        {after && <p className="m-0 text-[13.5px] leading-[1.7]">{renderRichInline(after, { isMath: true, keyPrefix: "post" })}</p>}
      </div>
    );
  }

  return renderRichInline(body, { isMath: true });
}
