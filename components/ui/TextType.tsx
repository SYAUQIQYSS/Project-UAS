"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TextTypeProps = {
  text: string;
  className?: string;
  typingSpeed?: number;
  initialDelay?: number;
  cursorCharacter?: string;
  showCursor?: boolean;
  loop?: boolean;
  pauseDuration?: number;
};

export function TextType({
  text,
  className = "",
  typingSpeed = 58,
  initialDelay = 180,
  cursorCharacter = "|",
  showCursor = true,
  loop = false,
  pauseDuration = 1800,
}: TextTypeProps) {
  const shouldReduceMotion = useReducedMotion();
  const characters = useMemo(() => Array.from(text), [text]);
  const [visibleCount, setVisibleCount] = useState(0);
  const renderedCount = shouldReduceMotion ? characters.length : visibleCount;

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;

    if (visibleCount < characters.length) {
      timeoutId = setTimeout(
        () => setVisibleCount((currentCount) => currentCount + 1),
        visibleCount === 0 ? initialDelay : typingSpeed,
      );
    } else if (loop) {
      timeoutId = setTimeout(() => setVisibleCount(0), pauseDuration);
    }

    return () => clearTimeout(timeoutId);
  }, [
    characters.length,
    initialDelay,
    loop,
    pauseDuration,
    shouldReduceMotion,
    typingSpeed,
    visibleCount,
  ]);

  return (
    <span aria-label={text} className={className}>
      <span aria-hidden="true">
        {characters.slice(0, renderedCount).map((character, index) => (
          <span key={`${character}-${index}`} className="inline-block">
            {character === " " ? "\u00A0" : character}
          </span>
        ))}
      </span>
      {showCursor ? (
        <span aria-hidden="true" className="animate-typing-cursor ml-2 text-[#D6FF00]">
          {cursorCharacter}
        </span>
      ) : null}
    </span>
  );
}
