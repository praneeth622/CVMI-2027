import { cn } from "@/lib/utils";
import type { ScheduleDay, Session } from "@/content/schedule";

const typeStyles: Record<Session["type"], string> = {
  keynote: "bg-maroon/10 text-maroon",
  session: "bg-emerald/10 text-emerald",
  special: "bg-gold/10 text-gold-dark",
  social: "bg-maroon/5 text-maroon-dark",
  break: "bg-surface-container text-on-surface-variant",
};

const typeLabel: Record<Session["type"], string> = {
  keynote: "Keynote",
  session: "Sessions",
  special: "Special",
  social: "Social",
  break: "Break",
};

export function ScheduleTable({ day }: { day: ScheduleDay }) {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      <div className="flex flex-wrap items-baseline justify-between gap-2 bg-maroon px-5 py-4 text-white">
        <h3 className="text-lg font-bold">{day.label}</h3>
        <span className="text-sm text-white/80">{day.date}</span>
      </div>
      <table className="w-full border-collapse text-sm">
        <tbody>
          {day.sessions.map((s, i) => (
            <tr
              key={`${s.time}-${i}`}
              className={cn(
                "align-top",
                i % 2 === 1 ? "bg-surface" : "bg-white",
              )}
            >
              <td className="w-36 whitespace-nowrap px-5 py-4 font-mono text-xs font-medium text-on-surface-variant sm:w-44 sm:text-sm">
                {s.time}
              </td>
              <td className="px-2 py-4">
                <span
                  className={cn(
                    "inline-block rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                    typeStyles[s.type],
                  )}
                >
                  {typeLabel[s.type]}
                </span>
              </td>
              <td className="px-5 py-4">
                <p className="font-semibold text-foreground">{s.title}</p>
                {s.detail && (
                  <p className="mt-1 text-on-surface-variant">{s.detail}</p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
