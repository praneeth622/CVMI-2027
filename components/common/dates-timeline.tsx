import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { importantDates } from "@/content/important-dates";

export function DatesTimeline() {
  return (
    <ol className="relative space-y-6 border-l-2 border-border pl-8">
      {importantDates.map((d) => (
        <li key={d.label} className="relative">
          <span
            className={cn(
              "absolute -left-[41px] flex size-5 items-center justify-center rounded-full ring-4 ring-background",
              d.done
                ? "bg-emerald text-white"
                : d.highlight
                  ? "bg-maroon text-white"
                  : "bg-surface-container",
            )}
          >
            {d.done && <Check className="size-3" />}
          </span>
          <div
            className={cn(
              "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md border px-4 py-3",
              d.highlight
                ? "border-maroon/20 bg-maroon/5"
                : "border-border bg-card",
            )}
          >
            <span
              className={cn(
                "font-semibold",
                d.highlight ? "text-maroon" : "text-foreground",
              )}
            >
              {d.label}
            </span>
            <span className="text-sm font-medium text-on-surface-variant">
              {d.date}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
