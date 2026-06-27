import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { ContactForm } from "@/components/forms/contact-form";
import { conference } from "@/content/conference";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with the CVMI 2027 organising committee at ${conference.host.name}.`,
};

export default function ContactPage() {
  const cards = [
    {
      Icon: Mail,
      label: "Email",
      value: conference.contact.email,
      href: `mailto:${conference.contact.email}`,
    },
    {
      Icon: Phone,
      label: "Phone",
      value: conference.contact.phone,
      href: `tel:${conference.contact.phoneHref}`,
    },
    {
      Icon: MapPin,
      label: "Address",
      value: conference.venue.addressLines.join(", "),
    },
  ];

  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title="Contact Us"
        subtitle="Questions about submissions, registration, or sponsorship? We're here to help."
      />

      <section className="py-section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Details */}
          <div>
            <SectionHeading eyebrow="Reach Us" title="Get in Touch" />
            <div className="mt-8 space-y-4">
              {cards.map(({ Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-md border border-border bg-card p-5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-maroon/10 text-maroon">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="font-medium text-foreground hover:text-maroon"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-md border border-border">
              <iframe
                title="Conference venue map"
                src={conference.venue.mapEmbed}
                className="h-[240px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div>
            <SectionHeading eyebrow="Message Us" title="Send a Message" />
            <div className="mt-8 rounded-md border border-border bg-card p-6 shadow-[var(--shadow-ambient)] sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
