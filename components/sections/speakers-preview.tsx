import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";
import { SpeakerCard } from "@/components/common/speaker-card";
import { Button } from "@/components/ui/button";
import { speakers } from "@/content/speakers";

export function SpeakersPreview({ muted = false }: { muted?: boolean }) {
  const featured = speakers.filter((s) => s.role === "Keynote").slice(0, 4);
  return (
    <section className={cn("py-section", muted && "bg-surface")}>
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Distinguished Speakers"
            title="Keynote Speakers"
            description="Hear from globally recognised leaders shaping the future of computer vision and AI."
          />
          <Button
            asChild
            variant="outline"
            className="h-11 border-maroon px-5 font-semibold text-maroon hover:bg-maroon hover:text-white"
          >
            <Link href="/speakers">
              All Speakers <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => (
            <SpeakerCard key={s.id} speaker={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
