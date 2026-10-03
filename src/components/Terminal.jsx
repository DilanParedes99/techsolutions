"use client";

import { useEffect, useRef, useState } from "react";

export default function Terminal({ lines }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotionRef.current) {
      setVisibleCount(lines.length);
      return;
    }

    let cancelled = false;
    let lineIndex = 0;

    function typeLine() {
      if (cancelled || lineIndex >= lines.length) return;
      const fullText = lines[lineIndex].text;
      let charIndex = 0;

      const interval = setInterval(() => {
        charIndex += 1;
        setTypedChars(charIndex);
        if (charIndex >= fullText.length) {
          clearInterval(interval);
          setVisibleCount((c) => c + 1);
          lineIndex += 1;
          setTypedChars(0);
          setTimeout(typeLine, 250);
        }
      }, 22);
    }

    const start = setTimeout(typeLine, 400);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full rounded-lg border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface-hover">
        <span className="w-2.5 h-2.5 rounded-full bg-remove/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F0A63E]/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-add/70" />
        <span className="ml-3 text-xs text-muted font-mono">deploy.sh</span>
      </div>
      <div className="p-5 font-mono text-sm leading-relaxed min-h-[180px]">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-muted select-none">{line.prompt}</span>
            <span className={line.success ? "text-add" : "text-ink"}>
              {line.text}
            </span>
          </div>
        ))}
        {visibleCount < lines.length && (
          <div className="flex gap-2">
            <span className="text-muted select-none">
              {lines[visibleCount].prompt}
            </span>
            <span
              className={
                lines[visibleCount].success ? "text-add" : "text-ink"
              }
            >
              {lines[visibleCount].text.slice(0, typedChars)}
              <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse align-middle" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
