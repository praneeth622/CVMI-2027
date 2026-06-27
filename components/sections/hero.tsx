import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/common/countdown";
import { conference } from "@/content/conference";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-maroon-dark text-white">
      {/* layered background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-maroon-dark via-maroon to-[#7a0420]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 size-96 rounded-full bg-gold/20 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">
            {conference.edition} IEEE International Conference
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Computer Vision &amp; Machine Intelligence
          </h1>

          <p className="mt-5 max-w-xl text-lg text-white/80">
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
              className="h-12 bg-white px-6 text-base font-semibold text-maroon hover:bg-white/90"
            >
              <Link href="/registration">
                Register Now <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 border-white/40 bg-transparent px-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/cfp">
                <FileText className="size-4" /> Call for Papers
              </Link>
            </Button>
          </div>
        </div>

        <div className="lg:justify-self-end">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-white/60">
            Conference begins in
          </p>
          <Countdown target={conference.dates.start} />
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              { value: "4", label: "Research Tracks" },
              { value: "8+", label: "Keynotes" },
              { value: "3", label: "Days" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-md border border-white/15 bg-white/5 px-3 py-4 backdrop-blur"
              >
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="mt-1 text-xs text-white/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
