import type { Metadata } from "next";
import Link from "next/link";
import { FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { TracksSection } from "@/components/sections/tracks-section";
import { DatesTimeline } from "@/components/common/dates-timeline";
import { Button } from "@/components/ui/button";
import { conference } from "@/content/conference";

export const metadata: Metadata = {
  title: "Call for Papers",
  description:
    "Submission guidelines, research tracks, and important dates for CVMI 2027.",
};

const guidelines = [
  "Papers must be original, unpublished, and not under review elsewhere.",
  "Submissions are limited to six (6) pages, including figures, tables, and references.",
  "All papers must follow the IEEE conference (double-column) template.",
  "Review is double-blind: remove all author names and affiliations from the manuscript.",
  "Submit through the conference portal (Microsoft CMT / EasyChair).",
  "At least one author must register and present in-person for IEEE Xplore inclusion.",
];

export default function CfpPage() {
  return (
    <>
      <PageHero
        breadcrumb="Call for Papers"
        title="Call for Papers"
        subtitle="We invite original research contributions across the breadth of computer vision and machine intelligence."
      />

      <TracksSection showAllTopics />

      {/* Guidelines + dates */}
      <section className="bg-surface py-section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="How to Submit"
              title="Submission Guidelines"
            />
            <ul className="mt-8 space-y-4">
              {guidelines.map((g) => (
                <li key={g} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald" />
                  <span className="text-on-surface-variant">{g}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="h-11 bg-maroon px-6 font-semibold text-white hover:bg-maroon-dark">
                <FileText className="size-4" /> Submit Paper
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 border-maroon px-6 font-semibold text-maroon hover:bg-maroon hover:text-white"
              >
                <Link href="/registration">
                  Registration <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Submission portal links are placeholders in this demo template.
            </p>
          </div>

          <div id="dates" className="scroll-mt-24">
            <SectionHeading eyebrow="Plan Ahead" title="Important Dates" />
            <div className="mt-8 rounded-md border border-border bg-card p-6 sm:p-8">
              <DatesTimeline />
            </div>
          </div>
        </div>
      </section>

      {/* Publication */}
      <section className="py-section">
        <div className="container-page">
          <div className="rounded-md border border-border bg-card p-8 text-center sm:p-12">
            <SectionHeading
              align="center"
              eyebrow="Publication"
              title="Indexed in IEEE Xplore"
              description={`Accepted and presented papers will be submitted for publication in ${conference.publication.proceedings}, with indexing through ${conference.publication.indexing.join(", ")}. Track-specific and IAPR Best Paper Awards will recognise outstanding contributions.`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
