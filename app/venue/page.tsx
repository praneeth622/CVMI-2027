import type { Metadata } from "next";
import { Plane, Train, Car, Hotel, MapPin, UtensilsCrossed } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { conference } from "@/content/conference";

export const metadata: Metadata = {
  title: "Venue & Travel",
  description: `Venue, travel, and accommodation information for CVMI 2027 at ${conference.venue.name}, ${conference.venue.city}.`,
};

const travel = [
  {
    Icon: Plane,
    title: "By Air",
    text: "Chennai International Airport (MAA) is approximately 35 km from campus, with cab and ride-share services widely available.",
  },
  {
    Icon: Train,
    title: "By Train",
    text: "Chennai Central and Tambaram are the nearest major railway stations, well connected to cities across India.",
  },
  {
    Icon: Car,
    title: "By Road",
    text: "The campus is located off the Vandalur–Kelambakkam Road, easily reachable by taxi and local transport.",
  },
];

const stay = [
  {
    Icon: Hotel,
    title: "Accommodation",
    text: "On-campus guest house rooms may be available on request. A list of partner hotels near campus will be shared with registered delegates.",
  },
  {
    Icon: UtensilsCrossed,
    title: "Food & Hospitality",
    text: "Working lunch, tea, and snacks are provided on all conference days, along with the banquet dinner. Vegetarian and non-vegetarian options are available.",
  },
];

export default function VenuePage() {
  return (
    <>
      <PageHero
        breadcrumb="Venue"
        title="Venue & Travel"
        subtitle={`${conference.venue.name}, ${conference.venue.city} — ${conference.dates.display}`}
      />

      {/* Venue + map */}
      <section className="py-section">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="The Venue" title={conference.venue.name} />
            <p className="mt-5 text-base leading-relaxed text-on-surface-variant">
              {conference.host.fullName} hosts CVMI 2027 on its modern campus in Chennai.
              The venue offers state-of-the-art auditoriums and seminar halls suited to a
              large international gathering.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-md border border-border bg-surface p-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-maroon" />
              <address className="text-sm not-italic text-on-surface-variant">
                <span className="font-semibold text-foreground">
                  {conference.venue.name}
                </span>
                <br />
                {conference.venue.addressLines.join(", ")}
              </address>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-border">
            <iframe
              title="Conference venue map"
              src={conference.venue.mapEmbed}
              className="h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Getting there */}
      <section className="bg-surface py-section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Getting There"
            title="How to Reach"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {travel.map(({ Icon, title, text }) => (
              <div
                key={title}
                className="rounded-md border border-border bg-card p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-md bg-maroon/10 text-maroon">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stay */}
      <section className="py-section">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {stay.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-md border border-border bg-card p-6">
              <div className="flex size-11 items-center justify-center rounded-md bg-emerald/10 text-emerald">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
