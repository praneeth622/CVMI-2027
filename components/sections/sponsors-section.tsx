import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";
import { sponsorTiers } from "@/content/sponsors";

const tierStyle: Record<string, string> = {
  Platinum: "text-maroon",
  Gold: "text-gold-dark",
  Silver: "text-on-surface-variant",
};

export function SponsorsSection({ muted = false }: { muted?: boolean }) {
  return (
    <section className={cn("py-section", muted && "bg-surface")}>
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Partners"
          title="Sponsors & Partners"
          description="CVMI 2027 is proud to be supported by leading organisations advancing AI and vision research."
          align="center"
        />
        <div className="mt-12 space-y-10">
          {sponsorTiers.map((tier) => (
            <div key={tier.tier}>
              <p
                className={cn(
                  "mb-4 text-center text-sm font-semibold uppercase tracking-widest",
                  tierStyle[tier.tier],
                )}
              >
                {tier.tier}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {tier.sponsors.map((s) => (
                  <div
                    key={s.name}
                    className="flex h-20 w-44 items-center justify-center rounded-md border border-border bg-surface px-4 text-center font-semibold text-on-surface-variant"
                  >
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Interested in sponsoring?{" "}
          <a
            href="/contact"
            className="font-medium text-maroon underline-offset-4 hover:underline"
          >
            Contact the organising committee
          </a>
          .
        </p>
      </div>
    </section>
  );
}
