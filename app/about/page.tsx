import type { Metadata } from "next";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { CtaBanner } from "@/components/sections/cta-banner";
import { conference } from "@/content/conference";
import { history } from "@/content/history";
import { campusGallery, imageCredit } from "@/content/gallery";

export const metadata: Metadata = {
  title: "About",
  description: `About ${conference.shortName} and its host, ${conference.host.fullName}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        title="About CVMI 2027"
        subtitle="A premier platform for presenting and discussing cutting-edge research in computer vision and machine intelligence."
      />

      {/* About the conference */}
      <section className="py-section">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-on-surface-variant">
            <SectionHeading eyebrow="The Conference" title="About CVMI 2027" />
            <p>
              The IEEE International Conference on Computer Vision and Machine Intelligence
              (CVMI) is a flagship annual gathering that unites academia and industry to
              advance the science and practice of intelligent vision systems. The{" "}
              {conference.edition} edition, {conference.shortName}, will be hosted by{" "}
              <strong className="text-foreground">{conference.host.fullName}</strong>.
            </p>
            <p>
              CVMI 2027 emphasises academia–industry collaboration, providing a forum for
              researchers, practitioners, and students to present peer-reviewed work,
              exchange ideas with global experts, and explore emerging directions in
              artificial intelligence, deep learning, and machine intelligence.
            </p>
            <p>
              All accepted and presented papers will be submitted for inclusion in{" "}
              {conference.publication.proceedings}, with indexing through{" "}
              {conference.publication.indexing.join(", ")}.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-md border border-border bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-maroon">
                At a Glance
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Edition", `${conference.edition} CVMI`],
                  ["Dates", conference.dates.display],
                  ["Venue", `${conference.venue.name}, ${conference.venue.city}`],
                  ["Proceedings", conference.publication.proceedings],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-on-surface-variant">{k}</dt>
                    <dd className="text-right font-medium text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Host institute */}
      <section className="bg-surface py-section">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Host"
            title={conference.host.name}
            description={conference.host.descriptor + "."}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4 text-base leading-relaxed text-on-surface-variant">
              <p>
                {conference.host.fullName} is an Institute of National Importance
                established by the Government of India, specialising in IT-enabled design
                and manufacturing. Guided by its motto{" "}
                <em className="text-foreground">“{conference.host.motto}”</em>, the institute
                fosters interdisciplinary research at the intersection of computing, design,
                and engineering.
              </p>
              <p>
                Located in Chennai, Tamil Nadu, the institute offers a vibrant academic
                campus and is an ideal setting for an international gathering on computer
                vision and machine intelligence.
              </p>
            </div>
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-[var(--shadow-ambient)]">
                <Image
                  src={campusGallery[0].src}
                  alt={campusGallery[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 text-white">
                  <p className="text-xl font-bold">{conference.host.name}</p>
                  <p className="text-sm text-white/80">{conference.host.motto}</p>
                </div>
              </div>
              <p className="mt-2 text-right text-xs text-muted-foreground">
                {imageCredit}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CVMI history */}
      <section className="py-section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Legacy"
            title="CVMI Through the Years"
            description="CVMI has grown into a respected international venue since its inception."
            align="center"
          />
          <ol className="mx-auto mt-12 max-w-3xl space-y-3">
            {history.map((e) => (
              <li
                key={e.year}
                className={cn(
                  "flex flex-wrap items-center gap-x-4 gap-y-1 rounded-md border px-5 py-4",
                  e.current
                    ? "border-maroon/30 bg-maroon/5"
                    : "border-border bg-card",
                )}
              >
                <span
                  className={cn(
                    "flex w-16 shrink-0 items-center justify-center rounded-md py-1 text-sm font-bold",
                    e.current
                      ? "bg-maroon text-white"
                      : "bg-surface-container text-foreground",
                  )}
                >
                  {e.year}
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">
                    {e.edition} CVMI{" "}
                    {e.current && (
                      <span className="ml-1 rounded-sm bg-gold/15 px-1.5 py-0.5 text-xs font-semibold text-gold-dark">
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-on-surface-variant">{e.host}</p>
                </div>
                <span className="text-sm text-on-surface-variant">{e.location}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
