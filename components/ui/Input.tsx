import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-sand/70"
        >
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "w-full rounded-xl border border-sand/15 bg-ink-800/60 px-4 py-3 text-sm text-sand",
            "placeholder:text-sand/30 outline-none transition-colors duration-150",
            "focus:border-amber/50 focus:ring-2 focus:ring-amber/20",
            error && "border-amber/70",
            className
          )}
          {...rest}
        />
        {error && <p className="mt-1.5 text-xs font-medium text-amber">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export default Input;
