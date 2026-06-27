import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { campusGallery, imageCredit } from "@/content/gallery";
import { conference } from "@/content/conference";

export function CampusGallery({ muted = false }: { muted?: boolean }) {
  return (
    <section className={cn("py-section", muted && "bg-surface")}>
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="The Venue"
            title="Hosted at IIITDM Kancheepuram"
            description="An Institute of National Importance in Chennai, set on a modern campus purpose-built for design, computing, and innovation."
          />
          <Button
            asChild
            variant="outline"
            className="h-11 border-maroon px-5 font-semibold text-maroon hover:bg-maroon hover:text-white"
          >
            <Link href="/venue">
              Travel &amp; Venue <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <figure className="group relative col-span-1 row-span-2 aspect-[4/5] overflow-hidden rounded-lg sm:col-span-2 lg:row-span-2">
            <Image
              src={campusGallery[0].src}
              alt={campusGallery[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/80 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-2 p-5 text-white">
              <MapPin className="size-4 text-gold-soft" />
              <span className="text-lg font-semibold">
                {conference.venue.name}, {conference.venue.city}
              </span>
            </figcaption>
          </figure>

          {campusGallery.slice(1).map((img) => (
            <figure
              key={img.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg sm:col-span-1 lg:col-span-2"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-4 text-sm font-medium text-white">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-right text-xs text-muted-foreground">{imageCredit}</p>
      </div>
    </section>
  );
}
