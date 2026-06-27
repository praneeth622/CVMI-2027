import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/common/countdown";
import { conference } from "@/content/conference";
import { heroImage } from "@/content/gallery";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-maroon-dark text-white">
      {/* Campus photograph */}
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-bottom"
      />
      {/* Legibility scrims */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-tr from-maroon-dark via-maroon-dark/92 to-maroon-dark/55"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-maroon-dark/70 via-transparent to-maroon-dark/85"
      />

      <div className="container-page relative grid items-center gap-y-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-16 lg:py-24">
        {/* Headline column */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur">
            <Sparkles className="size-3.5 text-gold-soft" />
            {conference.edition} IEEE International Conference
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Computer Vision &amp;
            <br />
            <span className="relative whitespace-nowrap">
              Machine Intelligence
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-gold"
              >
                <path
                  d="M2 8 C 80 2, 220 2, 298 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
            {conference.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4 text-gold-soft" />
              {conference.dates.display}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-gold-soft" />
              {conference.venue.name}, {conference.venue.city}
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              asChild
              className="h-12 bg-white px-6 text-base font-semibold text-maroon shadow-lg shadow-black/20 hover:bg-white/90"
            >
              <Link href="/registration">
                Register Now <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 border-white/40 bg-white/5 px-6 text-base font-semibold text-white backdrop-blur hover:bg-white/15 hover:text-white"
            >
              <Link href="/cfp">
                <FileText className="size-4" /> Call for Papers
              </Link>
            </Button>
          </div>
        </div>

        {/* Floating details card */}
        <div className="rounded-xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-8 lg:justify-self-end">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            Conference begins in
          </p>
          <div className="mt-4">
            <Countdown target={conference.dates.start} />
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 text-center">
            {[
              { value: "4", label: "Tracks" },
              { value: "8+", label: "Keynotes" },
              { value: "3", label: "Days" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wide text-white/65">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-white/70">
            Proceedings in{" "}
            <span className="font-semibold text-gold-soft">
              {conference.publication.proceedings}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
