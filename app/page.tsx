import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, BookOpen } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { TracksSection } from "@/components/sections/tracks-section";
import { SpeakersPreview } from "@/components/sections/speakers-preview";
import { SponsorsSection } from "@/components/sections/sponsors-section";
import { CampusGallery } from "@/components/sections/campus-gallery";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/common/section-heading";
import { DatesTimeline } from "@/components/common/dates-timeline";
import { Button } from "@/components/ui/button";
import { conference } from "@/content/conference";
import { campusGallery } from "@/content/gallery";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* About / host intro */}
      <section className="py-section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About the Conference"
              title="A premier forum for vision &amp; intelligence research"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-on-surface-variant">
              <p>
                {conference.shortName} is the {conference.edition} edition of the IEEE
                International Conference on Computer Vision and Machine Intelligence,
                hosted by <strong className="text-foreground">{conference.host.fullName}</strong>.
              </p>
              <p>
                The conference brings together researchers, industry experts, and students
                to share advances in artificial intelligence, deep learning, and machine
                intelligence through peer-reviewed research, keynotes, tutorials, and a
                dedicated PhD colloquium.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { Icon: Building2, label: "Hosted by", value: conference.host.name },
                { Icon: BookOpen, label: "Proceedings", value: conference.publication.proceedings },
                { Icon: Globe2, label: "Format", value: "In-person" },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="rounded-md border border-border bg-card p-4">
                  <Icon className="size-5 text-maroon" />
                  <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <Button
              asChild
              className="mt-8 h-11 bg-maroon px-6 font-semibold text-white hover:bg-maroon-dark"
            >
              <Link href="/about">
                Learn More <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-[var(--shadow-ambient)]">
              <Image
                src={campusGallery[0].src}
                alt={campusGallery[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* floating accent badge */}
            <div className="absolute -bottom-5 -left-3 hidden rounded-md border border-border bg-card px-5 py-4 shadow-[var(--shadow-ambient)] sm:block">
              <p className="text-2xl font-bold text-maroon">{conference.edition}</p>
              <p className="text-xs uppercase tracking-wide text-on-surface-variant">
                Edition of CVMI
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Important dates */}
      <section className="bg-surface py-section">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Mark Your Calendar"
            title="Important Dates"
            description="Key deadlines for submissions and registration leading up to the conference."
          />
          <div className="mx-auto mt-12 max-w-2xl rounded-lg border border-border bg-card p-6 sm:p-10">
            <DatesTimeline />
          </div>
        </div>
      </section>

      <Highlights />
      <TracksSection muted />
      <SpeakersPreview />
      <CampusGallery muted />
      <SponsorsSection />
      <CtaBanner />
    </>
  );
}
