import Link from "next/link";
import { cn } from "@/lib/utils";
import { conference } from "@/content/conference";

/**
 * Text-based brand lockup (placeholder for an official logo image).
 * Drop a real logo into /public/images and swap the mark below when available.
 */
export function Logo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${conference.shortName} home`}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md font-bold tracking-tight",
          inverted
            ? "bg-white text-maroon"
            : "bg-maroon text-white",
        )}
      >
        CV
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-bold tracking-tight",
            inverted ? "text-white" : "text-maroon",
          )}
        >
          CVMI 2027
        </span>
        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.08em]",
            inverted ? "text-white/70" : "text-on-surface-variant",
          )}
        >
          IIITDM Kancheepuram
        </span>
      </span>
    </Link>
  );
}
