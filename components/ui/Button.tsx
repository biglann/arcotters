import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  title?: string;
}

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className" | "disabled" | "title"
>;

interface ButtonAsButton extends BaseProps, NativeButtonProps {
  href?: undefined;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  external?: boolean;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary: "bg-amber text-ink hover:bg-amber-light shadow-glow-amber",
  secondary: "glass text-sand hover:border-sand/30 hover:bg-sand/10",
  ghost: "text-sand/80 hover:text-sand",
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold " +
  "transition-all duration-200 ease-out disabled:opacity-40 disabled:cursor-not-allowed " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/60";

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", children, className, disabled, title } = props;
  const classes = cn(
    base,
    variantClasses[variant],
    sizeClasses[size],
    disabled && "pointer-events-none opacity-40",
    className
  );

  if ("href" in props && props.href) {
    const { href, external } = props;
    // A disabled "link" (e.g. features not live yet) renders as a
    // non-interactive span so it can't be tabbed to or clicked, while
    // keeping the same visual footprint as the real CTA that replaces it.
    if (disabled) {
      return (
        <span className={classes} title={title} aria-disabled="true">
          {children}
        </span>
      );
    }
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} title={title}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} title={title}>
        {children}
      </Link>
    );
  }

  const { href: _href, ...buttonProps } = props as ButtonAsButton & { href?: undefined };
  return (
    <button {...buttonProps} disabled={disabled} title={title} className={classes}>
      {children}
    </button>
  );
}
