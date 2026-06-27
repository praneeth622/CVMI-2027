import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { tracks } from "@/content/tracks";

export function TracksSection({
  showAllTopics = false,
  muted = false,
}: {
  showAllTopics?: boolean;
  muted?: boolean;
}) {
  return (
    <section className={cn("py-section", muted && "bg-surface")}>
      <div className="container-page">
        <SectionHeading
          eyebrow="Call for Papers"
          title="Research Tracks"
          description="Original, unpublished research is invited across four broad tracks spanning the breadth of computer vision and machine intelligence."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {tracks.map((track, i) => (
            <div
              key={track.id}
              className="flex flex-col rounded-md border border-border bg-card p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-maroon font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {track.title}
                  </h3>
                  <p className="mt-1 text-sm text-on-surface-variant">
                    {track.summary}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {(showAllTopics ? track.topics : track.topics.slice(0, 4)).map(
                  (topic) => (
                    <span
                      key={topic}
                      className="rounded-sm bg-emerald/10 px-2.5 py-1 text-xs font-medium text-emerald"
                    >
                      {topic}
                    </span>
                  ),
                )}
                {!showAllTopics && track.topics.length > 4 && (
                  <span className="rounded-sm bg-surface-container px-2.5 py-1 text-xs font-medium text-on-surface-variant">
                    +{track.topics.length - 4} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        {!showAllTopics && (
          <div className="mt-10 text-center">
            <Button
              asChild
              variant="outline"
              className="h-11 border-maroon px-6 font-semibold text-maroon hover:bg-maroon hover:text-white"
            >
              <Link href="/cfp">
                View Full Call for Papers <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
