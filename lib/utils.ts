type ClassValue = string | number | null | boolean | undefined;

/**
 * Minimal classnames combinator so components can conditionally join
 * Tailwind classes without pulling in an extra dependency.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
