import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { CommitteeCard } from "@/components/common/committee-card";
import { committee } from "@/content/committee";

export const metadata: Metadata = {
  title: "Committee",
  description: "Organizing and advisory committee for CVMI 2027.",
};

export default function CommitteePage() {
  return (
    <>
      <PageHero
        breadcrumb="Committee"
        title="Organizing Committee"
        subtitle="The dedicated team and advisors bringing CVMI 2027 to life."
      />

      {committee.map((group, idx) => (
        <section
          key={group.id}
          className={idx % 2 === 1 ? "bg-surface py-section" : "py-section"}
        >
          <div className="container-page">
            <SectionHeading
              eyebrow={`Section ${String(idx + 1).padStart(2, "0")}`}
              title={group.title}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.members.map((m) => (
                <CommitteeCard key={m.name} member={m} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-border py-12">
        <div className="container-page text-center text-sm text-muted-foreground">
          Committee names shown here are placeholders for this demo template.
        </div>
      </section>
    </>
  );
}
