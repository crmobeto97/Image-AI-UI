import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
  busy?: boolean;
}

/** Circular outlined action button (trash button in the design). */
export default function IconButton({ label, children, busy = false, className = "", ...props }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-busy={busy}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-muted text-muted transition-colors hover:bg-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent ${busy ? "animate-pulse" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
