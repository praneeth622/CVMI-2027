import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { conference } from "@/content/conference";
import { footerQuickLinks, navItems } from "@/content/nav";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import {
  XIcon,
  LinkedinIcon,
  FacebookIcon,
  YoutubeIcon,
} from "@/components/common/social-icons";

const socialLinks = [
  { href: conference.social.twitter, label: "Twitter / X", Icon: XIcon },
  { href: conference.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: conference.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: conference.social.youtube, label: "YouTube", Icon: YoutubeIcon },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-maroon-dark text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <div>
            <p className="text-xl font-bold text-white">{conference.shortName}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/70">
              {conference.fullName}
            </p>
          </div>
          <p className="text-sm italic text-white/60">“{conference.tagline}”</p>
          <div className="flex gap-2 pt-1">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            {footerQuickLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-soft" />
              <span>
                {conference.venue.name}
                <br />
                {conference.venue.addressLines.join(", ")}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-gold-soft" />
              <a href={`mailto:${conference.contact.email}`} className="hover:text-white">
                {conference.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-gold-soft" />
              <a href={`tel:${conference.contact.phoneHref}`} className="hover:text-white">
                {conference.contact.phone}
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Stay Updated
          </h3>
          <p className="mb-4 text-sm text-white/70">
            Get announcements on submissions, keynotes, and deadlines.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {conference.dates.start.slice(0, 4)} {conference.shortName}, hosted by{" "}
            {conference.host.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {navItems.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
            <span className="text-white/40">· Template / demo content</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
