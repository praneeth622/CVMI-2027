export type Highlight = {
  title: string;
  description: string;
  icon: string; // lucide icon name
};

/** "Key attractions" of the conference (mirrors CVMI structure). */
export const highlights: Highlight[] = [
  {
    title: "IEEE Xplore Proceedings",
    description:
      "All accepted and presented papers will be submitted for publication in IEEE Xplore.",
    icon: "BookOpenCheck",
  },
  {
    title: "Best Paper Awards",
    description:
      "Track-specific and IAPR Best Paper Awards recognising outstanding research contributions.",
    icon: "Award",
  },
  {
    title: "Indexed & Discoverable",
    description:
      "Proceedings indexed through Scopus, DBLP, and Google Scholar for wide reach.",
    icon: "Search",
  },
  {
    title: "Industry Tutorials",
    description:
      "Hands-on, industry-sponsored tutorials covering the latest tools and techniques.",
    icon: "Wrench",
  },
  {
    title: "PhD Colloquium",
    description:
      "A dedicated forum for doctoral scholars to present work and receive expert mentoring.",
    icon: "GraduationCap",
  },
  {
    title: "Networking",
    description:
      "Connect with leading researchers, practitioners, and students from around the world.",
    icon: "Users",
  },
];
