"use client";
import { useEffect, useState, type RefObject } from "react";

interface Props {
  targetRef: RefObject<HTMLElement | null>;
}

export default function ReadingProgress({ targetRef }: Props) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const onScroll = () => {
      const top = el.getBoundingClientRect().top;
      const height = el.offsetHeight;
      const vh = window.innerHeight;

      if (top > vh) { setWidth(0); return; }
      if (top + height < 0) { setWidth(100); return; }

      const scrolled = -top + vh;
      const total = height + vh;
      setWidth(Math.min(100, Math.max(0, Math.round((scrolled / total) * 100))));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [targetRef]);

  return (
    <div
      className="reading-progress-bar"
      style={{ width: `${width}%` }}
      role="progressbar"
      aria-valuenow={width}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    />
  );
}
