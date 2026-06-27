import {
  BookOpenCheck,
  Award,
  Search,
  Wrench,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";
import { highlights } from "@/content/highlights";

const icons: Record<string, LucideIcon> = {
  BookOpenCheck,
  Award,
  Search,
  Wrench,
  GraduationCap,
  Users,
};

export function Highlights({ muted = false }: { muted?: boolean }) {
  return (
    <section className={cn("py-section", muted && "bg-surface")}>
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Attend"
          title="Conference Highlights"
          description="CVMI 2027 offers a premier platform for presenting and discussing cutting-edge research in computer vision and machine intelligence."
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => {
            const Icon = icons[h.icon] ?? BookOpenCheck;
            return (
              <div
                key={h.title}
                className="rounded-md border border-border bg-card p-6 transition-shadow hover:shadow-[var(--shadow-ambient)]"
              >
                <div className="flex size-11 items-center justify-center rounded-md bg-maroon/10 text-maroon">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {h.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
