import { CheckIcon } from "@/components/icons";

interface Props {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export default function Checkbox({ checked, indeterminate = false, onChange, label }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : checked}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onChange(!checked);
      }}
      className={`flex h-4 w-4 items-center justify-center border-2 border-slate focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${checked || indeterminate ? "bg-slate text-white" : "bg-white"}`}
    >
      {checked && <CheckIcon size={12} />}
      {!checked && indeterminate && <span className="h-0.5 w-2 bg-white" />}
    </button>
  );
}
