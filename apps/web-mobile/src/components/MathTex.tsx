import katex from "katex";
import { useEffect, useRef } from "react";

interface MathTexProps {
  latex: string;
  display?: boolean;
  className?: string;
}

/** Safe KaTeX rendering via direct DOM mount with `trust: false` (no untrusted HTML injection). */
export function MathTex({ latex, display = false, className = "" }: MathTexProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    try {
      katex.render(latex, ref.current, {
        displayMode: display,
        throwOnError: false,
        trust: false,
        strict: "ignore",
      });
    } catch {
      ref.current.textContent = latex;
    }
  }, [latex, display]);

  return <span ref={ref} className={className} />;
}
