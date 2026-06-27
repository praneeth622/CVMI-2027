export type Session = {
  time: string;
  title: string;
  detail?: string;
  type: "keynote" | "session" | "break" | "special" | "social";
};

export type ScheduleDay = {
  id: string;
  date: string;
  label: string;
  sessions: Session[];
};

/** Placeholder 3-day program. */
export const schedule: ScheduleDay[] = [
  {
    id: "day-1",
    date: "December 9, 2027",
    label: "Day 1 — Tutorials & Inauguration",
    sessions: [
      { time: "08:30 – 09:30", title: "Registration & Welcome Kit", type: "break" },
      { time: "09:30 – 10:30", title: "Inaugural Ceremony", detail: "Lighting of the lamp, welcome address by the Director, IIITDM Kancheepuram", type: "special" },
      { time: "10:30 – 11:00", title: "Networking Tea", type: "break" },
      { time: "11:00 – 12:30", title: "Keynote: Foundation Models for Open-World Visual Perception", detail: "Prof. Elena Márquez, ETH Zürich", type: "keynote" },
      { time: "12:30 – 13:30", title: "Lunch", type: "break" },
      { time: "13:30 – 15:30", title: "Tutorial Track A & B (Parallel)", detail: "Hands-on industry-sponsored tutorials", type: "session" },
      { time: "15:30 – 16:00", title: "Tea Break", type: "break" },
      { time: "16:00 – 18:00", title: "PhD Colloquium — Session I", detail: "Doctoral research presentations & mentoring", type: "special" },
    ],
  },
  {
    id: "day-2",
    date: "December 10, 2027",
    label: "Day 2 — Technical Sessions",
    sessions: [
      { time: "09:00 – 10:30", title: "Keynote: Multimodal Reasoning at Scale", detail: "Dr. Rohan Iyer, Google DeepMind", type: "keynote" },
      { time: "10:30 – 11:00", title: "Networking Tea", type: "break" },
      { time: "11:00 – 13:00", title: "Technical Sessions 1–3 (Parallel)", detail: "AI & Machine Intelligence · Recognition & Processing", type: "session" },
      { time: "13:00 – 14:00", title: "Lunch", type: "break" },
      { time: "14:00 – 15:30", title: "Keynote: Trustworthy AI for Clinical Imaging", detail: "Prof. Akiko Tanaka, University of Tokyo", type: "keynote" },
      { time: "15:30 – 16:00", title: "Tea Break", type: "break" },
      { time: "16:00 – 18:00", title: "Technical Sessions 4–6 (Parallel)", detail: "Advanced Vision · Intelligent Systems", type: "session" },
      { time: "19:30 – 22:00", title: "Conference Banquet Dinner", detail: "Cultural programme & networking", type: "social" },
    ],
  },
  {
    id: "day-3",
    date: "December 11, 2027",
    label: "Day 3 — Sessions & Awards",
    sessions: [
      { time: "09:00 – 10:30", title: "Keynote: Efficient On-Device Vision", detail: "Dr. Samuel Okoro, Microsoft Research", type: "keynote" },
      { time: "10:30 – 11:00", title: "Networking Tea", type: "break" },
      { time: "11:00 – 13:00", title: "Technical Sessions 7–9 (Parallel)", type: "session" },
      { time: "13:00 – 14:00", title: "Lunch", type: "break" },
      { time: "14:00 – 15:30", title: "Industry Panel: AI in the Real World", detail: "Panel discussion with industry leaders", type: "special" },
      { time: "15:30 – 16:30", title: "Best Paper Awards & Valedictory", detail: "Track-specific & IAPR Best Paper Awards", type: "special" },
      { time: "16:30 – 17:00", title: "Closing & High Tea", type: "social" },
    ],
  },
];
