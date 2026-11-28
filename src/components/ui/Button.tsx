import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger-text";
}

export default function Button({ variant = "primary", className = "", type = "button", ...props }: Props) {
  const styles =
    variant === "primary"
      ? "rounded-[8px] bg-ink px-5 py-2 text-base font-bold text-white hover:bg-black disabled:cursor-not-allowed disabled:bg-disabled"
      : "px-2 py-2 text-base text-danger hover:underline disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <button
      type={type}
      className={`${styles} focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
      {...props}
    />
  );
}
