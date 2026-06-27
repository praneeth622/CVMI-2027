import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { SpeakerCard } from "@/components/common/speaker-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { speakers } from "@/content/speakers";

export const metadata: Metadata = {
  title: "Speakers",
  description: "Keynote and invited speakers for CVMI 2027.",
};

export default function SpeakersPage() {
  const keynotes = speakers.filter((s) => s.role === "Keynote");
  const invited = speakers.filter((s) => s.role === "Invited");

  return (
    <>
      <PageHero
        breadcrumb="Speakers"
        title="Speakers"
        subtitle="Globally recognised researchers and practitioners shaping the future of computer vision and AI."
      />

      <section className="py-section">
        <div className="container-page">
          <SectionHeading eyebrow="Plenary" title="Keynote Speakers" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {keynotes.map((s) => (
              <SpeakerCard key={s.id} speaker={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="container-page">
          <SectionHeading eyebrow="Featured" title="Invited Speakers" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {invited.map((s) => (
              <SpeakerCard key={s.id} speaker={s} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Speaker line-up is illustrative (demo content) and subject to confirmation.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Don't miss these talks"
        description="Register for CVMI 2027 to attend keynotes, technical sessions, and tutorials in person."
      />
    </>
  );
}
