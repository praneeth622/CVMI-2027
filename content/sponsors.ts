export type SponsorTier = {
  tier: "Platinum" | "Gold" | "Silver";
  sponsors: { name: string; image?: string }[];
};

/** Placeholder sponsor list. */
export const sponsorTiers: SponsorTier[] = [
  {
    tier: "Platinum",
    sponsors: [{ name: "TechNova Labs" }, { name: "VisionAI Systems" }],
  },
  {
    tier: "Gold",
    sponsors: [
      { name: "DeepMatrix" },
      { name: "Quantum Compute" },
      { name: "DataForge" },
    ],
  },
  {
    tier: "Silver",
    sponsors: [
      { name: "NeuralEdge" },
      { name: "PixelWorks" },
      { name: "InferoTech" },
      { name: "CloudSpan" },
    ],
  },
];
