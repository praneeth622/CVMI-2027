import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { ScheduleTable } from "@/components/common/schedule-table";
import { CtaBanner } from "@/components/sections/cta-banner";
import { schedule } from "@/content/schedule";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Three-day program and technical sessions for CVMI 2027.",
};

const legend = [
  { label: "Keynote", className: "bg-maroon/10 text-maroon" },
  { label: "Sessions", className: "bg-emerald/10 text-emerald" },
  { label: "Special", className: "bg-gold/10 text-gold-dark" },
  { label: "Social", className: "bg-maroon/5 text-maroon-dark" },
  { label: "Break", className: "bg-surface-container text-on-surface-variant" },
];

export default function SchedulePage() {
  return (
    <>
      <PageHero
        breadcrumb="Schedule"
        title="Program Schedule"
        subtitle="A three-day program of keynotes, technical sessions, tutorials, and the PhD colloquium."
      />

      <section className="py-section">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading eyebrow="Program" title="Conference Schedule" />
            <div className="flex flex-wrap gap-2">
              {legend.map((l) => (
                <span
                  key={l.label}
                  className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-wide ${l.className}`}
                >
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            {schedule.map((day) => (
              <ScheduleTable key={day.id} day={day} />
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            The detailed program is illustrative (demo content) and subject to change.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Reserve your seat"
        description="Register now to attend all three days of keynotes, sessions, and networking."
      />
    </>
  );
}
