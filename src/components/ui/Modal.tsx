"use client";

import { useEffect, type ReactNode } from "react";

interface Props {
  open: boolean;
  onClose?: () => void;
  labelledBy: string;
  children: ReactNode;
}

/** Centered dialog over a blurred backdrop (Frames 656–661). */
export default function Modal({ open, onClose, labelledBy, children }: Props) {
  useEffect(() => {
    if (!open || !onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 top-11 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[3px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className="flex max-h-[85vh] min-h-[360px] w-full sm:h-[360px] max-w-[600px] flex-col justify-between overflow-y-auto rounded-[20px] bg-surface px-14 pb-10 pt-12 shadow-modal"
      >
        {children}
      </div>
    </div>
  );
}
