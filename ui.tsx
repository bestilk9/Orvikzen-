import { useEffect, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { sfx } from "../game/audio";
import { useSave } from "../game/save";

const PATHS: Record<string, ReactNode> = {
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  play: <path d="M7 4.5v15l12-7.5z" fill="currentColor" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="3" />,
  map: <path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20" />,
  daily: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />,
  trophy: <path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1.5 4.5 3.5 4.5M17 6h3c0 3-1.500 4.500-3.500 4.500M12 14v4M8 20h8" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3.200" />
      <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1-4 4.500-6 8-6s7 2 8 6" />
    </>
  ),
  skins: <path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9" />,
  lock: <path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3" />,
  star: <path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3.100L6.400 20l1.200-6.200L3 9.500l6.300-.8z" fill="currentColor" />,
  hammer: <path d="M13 3l8 8-3 3-8-8zM12 10l-9 9 2 2 9-9" />,
  refresh: <path d="M20 8a8.500 8.500 0 00-15-1M4 3v5h5M4 16a8.500 8.500 0 0015 1M20 21v-5h-5" />,
  rotate: <path d="M20 12a8 8 0 11-3-6.200M20 3v5h-5M9 9h6v6H9z" />,
  undo: <path d="M9 14L4 9l5-5M4 9h10.500a5.500 5.500 0 010 11H11" />,
  bulb: <path d="M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 00-4 11.600c.800.700 1 1.400 1 2.400h6c0-1 .200-1.700 1-2.400a6.500 6.500 0 00-4-11.600z" />,
  events: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  medal: <path d="M8 3l4 7 4-7M12 10a5.500 5.500 0 110 11 5.500 5.500 0 010-11zM12 13.500v4" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12.500 16V8M17 16v-7" />,
  turnRight: <path d="M20 12a8 8 0 11-2.600-5.900M19.500 2.500v5h-5" />,
  turnLeft: <path d="M4 12a8 8 0 102.600-5.900M4.500 2.500v5h5" />,
  help: <path d="M9.200 9a2.900 2.900 0 115 2c-1 1-2.200 1.400-2.200 3M12 18v.200M12 2.500a9.500 9.500 0 110 19 9.500 9.500 0 010-19z" />,
  home: <path d="M4 11l8-7 8 7M6 10v10h12V10" />,
  check: <path d="M5 12.500l4.500 4.500L19 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

interface BtnProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "glass" | "gold" | "danger";
  className?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  label?: string;
}

export function Button({ children, onClick, variant = "glass", className, disabled, autoFocus, label }: BtnProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      autoFocus={autoFocus}
      aria-label={label}
      onClick={() => {
        sfx("click");
        onClick?.();
      }}
      className={cn("btn", `btn-${variant}`, className)}
    >
      {children}
    </button>
  );
}

export function IconButton({ icon, label, onClick, className }: { icon: string; label: string; onClick: () => void; className?: string }) {
  return (
    <Button onClick={onClick} label={label} className={cn("!h-11 !w-11 !rounded-2xl !p-0", className)}>
      <Icon name={icon} />
    </Button>
  );
}

export function Coins({ className }: { className?: string }) {
  const coins = useSave().coins;
  return (
    <div className={cn("glass flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold tabular-nums", className)} title="Kıvılcım">
      <span className="text-amber-300 drop-shadow-[0_0_6px_#fbbf24]">◈</span>
      {coins.toLocaleString("tr-TR")}
    </div>
  );
}

export function Stars({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count} yıldız`}>
      {[1, 2, 3].map((i) => (
        <Icon
          key={i}
          name="star"
          size={size}
          className={i <= count ? "text-amber-300 drop-shadow-[0_0_5px_rgba(251,191,36,.8)]" : "text-white/15"}
        />
      ))}
    </span>
  );
}

export function Progress({ value, max, className }: { value: number; max: number; className?: string }) {
  const pct = Math.min(100, (value / Math.max(1, max)) * 100);
  return (
    <div
      className={cn("h-2 overflow-hidden rounded-full bg-white/[0.07] ring-1 ring-inset ring-white/5", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
    >
      <div className="progress-fill h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Standard full-height page with a back button; Esc also goes back. */
export function Page({ title, onBack, children, footer }: { title: string; onBack: () => void; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onBack();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onBack]);
  return (
    <div className="screen safe mx-auto flex h-dvh w-full max-w-xl flex-col">
      <header className="flex items-center gap-3 px-4 pb-3">
        <IconButton icon="back" label="Geri" onClick={onBack} />
        <h1 className="flex-1 text-lg font-semibold tracking-wide">{title}</h1>
        <Coins />
      </header>
      <main className="scroll-area min-h-0 flex-1 overflow-y-auto px-4 pb-6">{children}</main>
      {footer}
    </div>
  );
}

export function Modal({ children, onClose, className }: { children: ReactNode; onClose?: () => void; className?: string }) {
  return (
    <div className="modal-back fixed inset-0 z-40 flex items-center justify-center p-5" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className={cn("modal-card scroll-area max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-[28px] p-6", className)}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function Toggle({ label, hint, value, onChange }: { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => {
        onChange(!value);
        sfx("click");
      }}
      className="flex w-full items-center gap-3 py-3 text-left"
    >
      <span className="flex-1">
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="block text-xs text-white/40">{hint}</span>}
      </span>
      <span className={cn("relative h-7 w-12 rounded-full transition-colors", value ? "toggle-on" : "bg-white/10")}>
        <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-all", value ? "left-6" : "left-1")} />
      </span>
    </button>
  );
}
