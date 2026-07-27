import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const areaId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="w-full">
        <label
          htmlFor={areaId}
          className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-sand/70"
        >
          {label}
        </label>
        <textarea
          id={areaId}
          ref={ref}
          rows={4}
          className={cn(
            "w-full resize-none rounded-xl border border-sand/15 bg-ink-800/60 px-4 py-3 text-sm text-sand",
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
Textarea.displayName = "Textarea";

export default Textarea;
