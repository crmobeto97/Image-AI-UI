import { GridIcon, ListIcon } from "@/components/icons";
import type { ViewMode } from "@/types/image";

interface Props {
  value: ViewMode;
  onChange: (view: ViewMode) => void;
}

const options: { value: ViewMode; label: string; Icon: typeof ListIcon }[] = [
  { value: "list", label: "Vista de lista", Icon: ListIcon },
  { value: "grid", label: "Vista de cuadrícula", Icon: GridIcon },
];

/** "Slider 3 sections" component from the design. */
export default function ViewToggle({ value, onChange }: Props) {
  return (
    <div role="radiogroup" aria-label="Vista" className="flex h-10 rounded-full bg-white shadow-pill">
      {options.map(({ value: option, label, Icon }) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => onChange(option)}
            className={`flex w-14 items-center justify-center rounded-full transition-colors focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-brand ${active ? "bg-slate text-white" : "text-ink hover:bg-canvas"}`}
          >
            <Icon size={22} />
          </button>
        );
      })}
    </div>
  );
}
