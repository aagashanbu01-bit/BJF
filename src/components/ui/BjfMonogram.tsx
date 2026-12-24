import { cn } from "@/lib/utils";

interface BjfMonogramProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Clean vector monogram echoing the verified circular `bjf` emblem
 * observed on Bangalore Juicy & Foods Salem signage & glassware.
 * Ready to swap with client's official vector SVG file once supplied.
 */
export function BjfMonogram({ className, size = "md" }: BjfMonogramProps) {
  const dims =
    size === "sm"
      ? "h-8 w-8 text-[11px]"
      : size === "lg"
      ? "h-12 w-12 text-base"
      : "h-9 w-9 text-xs";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-[#F7F6F1] font-serif font-bold lowercase tracking-tight text-[#DC2626] ring-2 ring-[#DC2626] shadow-[0_0_24px_rgba(220,38,38,0.28)] select-none",
        dims,
        className
      )}
      aria-label="BJF Logo Mark"
    >
      <span className="leading-none -translate-y-[0.5px]">bjf</span>
    </span>
  );
}
