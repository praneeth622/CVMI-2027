export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Call for Papers", href: "/cfp" },
  { label: "Speakers", href: "/speakers" },
  { label: "Committee", href: "/committee" },
  { label: "Schedule", href: "/schedule" },
  { label: "Registration", href: "/registration" },
  { label: "Venue", href: "/venue" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "About CVMI 2027", href: "/about" },
  { label: "Call for Papers", href: "/cfp" },
  { label: "Important Dates", href: "/cfp#dates" },
  { label: "Registration Fees", href: "/registration" },
  { label: "Program Schedule", href: "/schedule" },
  { label: "Travel & Venue", href: "/venue" },
];
