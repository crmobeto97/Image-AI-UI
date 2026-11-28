"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import type { SortDirection } from "@/types/image";

interface Props {
  label: string;
  active: boolean;
  direction: SortDirection;
  options: { direction: SortDirection; label: string }[];
  onSelect: (direction: SortDirection) => void;
}

/** "Fecha ▾" / "Nombre ▾" sort menus. */
export default function SortDropdown({ label, active, direction, options, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-6 rounded-lg px-2 py-2 text-base text-[#5B5E6B] hover:bg-white/60 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-brand `}
      >
        {label}
        <ChevronDownIcon size={20} className={`text-ink transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul id={menuId} role="menu" className="absolute left-0 top-full z-20 mt-1 min-w-full overflow-hidden rounded-lg bg-white py-1 shadow-pill">
          {options.map((option) => {
            const selected = active && option.direction === direction;
            return (
              <li key={option.direction} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onSelect(option.direction);
                    setOpen(false);
                  }}
                  className={`block w-full whitespace-nowrap px-4 py-2 text-left text-sm hover:bg-canvas ${selected ? "font-semibold" : ""}`}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
