import { useId } from "react";
import { cn } from "../utils/cn";

/** Isometric cube emblem inside a hex frame — the ORVIKZEN mark. */
export function Emblem({ size = 72, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8af3ff" />
          <stop offset="1" stopColor="#1f8fff" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b6cff" />
          <stop offset="1" stopColor="#2b1f73" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d59bff" />
          <stop offset="1" stopColor="#6a2fd6" />
        </linearGradient>
      </defs>
      <path d="M50 3 L91 26.5 V73.5 L50 97 L9 73.5 V26.5 Z" fill="none" stroke={`url(#${id}a)`} strokeWidth="2" opacity="0.55" />
      <g className="emblem-top">
        <path d="M50 17 L78 33 L50 49 L22 33 Z" fill={`url(#${id}a)`} />
        <path d="M50 26 L62 33 L50 40 L38 33 Z" fill="#061022" opacity="0.75" />
      </g>
      <g className="emblem-left">
        <path d="M20 37 L48 53 V85 L20 69 Z" fill={`url(#${id}b)`} />
        <path d="M26 48 L42 57 L26 67 Z" fill="#9fb2ff" opacity="0.55" />
      </g>
      <g className="emblem-right">
        <path d="M80 37 L52 53 V85 L80 69 Z" fill={`url(#${id}c)`} />
        <path d="M58 59 L74 50 L58 73 Z" fill="#f3dcff" opacity="0.5" />
      </g>
      <path d="M22 33 L50 49 L78 33 M50 49 V84" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

const GLYPHS: { d: string; w: number }[] = [
  { w: 30, d: "M9 3H21L28 10V30L21 37H9L2 30V10Z" },
  { w: 28, d: "M3 38V3H19L25 9V15L19 21H3M15 21L26 38" },
  { w: 30, d: "M2 2L15 36L28 2" },
  { w: 6, d: "M3 2V38" },
  { w: 28, d: "M3 2V38M25 3L5 20L26 37" },
  { w: 28, d: "M2 3H25L3 37H27" },
  { w: 26, d: "M24 3H9L3 9V31L9 37H24M10 20H21" },
  { w: 28, d: "M3 38V3L25 37V2" },
];

export function Wordmark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  let x = 0;
  const gap = 9;
  const placed = GLYPHS.map((g) => {
    const at = x;
    x += g.w + gap;
    return { ...g, at };
  });
  const width = x - gap;
  return (
    <svg viewBox={`-4 -4 ${width + 8} 48`} className={cn("wordmark", className)} role="img" aria-label="ORVIKZEN">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2={width} y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9ff6ff" />
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b59cff" />
        </linearGradient>
      </defs>
      {placed.map((g, i) => (
        <path
          key={i}
          d={g.d}
          transform={`translate(${g.at} 0)`}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="4.6"
          strokeLinejoin="miter"
        />
      ))}
    </svg>
  );
}

/** The creator's signature. */
export function Signature({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.22em] text-white/45", className)}>
      <span className="h-px w-6 bg-gradient-to-r from-transparent to-white/30" />
      <BeanMark />
      <span lang="en">
        Designed &amp; Created by <b className="font-semibold text-amber-200/90">BEAN</b>
      </span>
      <span className="h-px w-6 bg-gradient-to-l from-transparent to-white/30" />
    </div>
  );
}

export function BeanMark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1L21.5 6.5V17.5L12 23L2.5 17.5V6.5Z" fill="none" stroke="#f2cd72" strokeWidth="1.6" />
      <path d="M8.8 6.8H13.2L15.4 8.6V10.4L13.6 12L15.8 13.6V15.6L13.4 17.3H8.8ZM8.8 12H13.6" fill="none" stroke="#f2cd72" strokeWidth="1.7" />
    </svg>
  );
}
