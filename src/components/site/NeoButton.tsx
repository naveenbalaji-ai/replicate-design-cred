import { forwardRef, type ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "lime" | "dark";
};

export const NeoButton = forwardRef<HTMLButtonElement, Props>(
  ({ className = "", variant = "lime", children, ...rest }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-display font-bold uppercase tracking-wide text-sm md:text-base";
    const v = variant === "lime" ? "neo" : "neo-dark";
    return (
      <button ref={ref} className={`${base} ${v} ${className}`} {...rest}>
        {children}
      </button>
    );
  }
);
NeoButton.displayName = "NeoButton";
