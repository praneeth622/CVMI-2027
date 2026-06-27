export type FeeRow = {
  category: string;
  earlyInr: number;
  lateInr: number;
  earlyUsd: number;
  lateUsd: number;
  member?: boolean;
};

/** Placeholder registration fees (INR for Indian delegates, USD for foreign). */
export const feeRows: FeeRow[] = [
  {
    category: "Student (IEEE/IAPR Member)",
    earlyInr: 10620,
    lateInr: 11800,
    earlyUsd: 236,
    lateUsd: 295,
    member: true,
  },
  {
    category: "Student (Non-Member)",
    earlyInr: 11800,
    lateInr: 12980,
    earlyUsd: 295,
    lateUsd: 354,
  },
  {
    category: "Academia (IEEE/IAPR Member)",
    earlyInr: 12980,
    lateInr: 14160,
    earlyUsd: 413,
    lateUsd: 472,
    member: true,
  },
  {
    category: "Academia (Non-Member)",
    earlyInr: 14160,
    lateInr: 15340,
    earlyUsd: 472,
    lateUsd: 531,
  },
  {
    category: "Industry (IEEE/IAPR Member)",
    earlyInr: 14160,
    lateInr: 16520,
    earlyUsd: 531,
    lateUsd: 590,
    member: true,
  },
  {
    category: "Industry (Non-Member)",
    earlyInr: 15340,
    lateInr: 17700,
    earlyUsd: 590,
    lateUsd: 649,
  },
];

export const feeNotes: string[] = [
  "Registration includes the conference kit, access to all keynote and technical sessions, networking tea & snacks, working lunch on conference days, and the conference banquet dinner.",
  "All fees are inclusive of 18% GST and are non-refundable.",
  "At least one author must register at the author rate for each accepted paper to be included in the IEEE Xplore proceedings.",
  "Multiple-paper discount: a 1.5× fee applies for two papers presented by the same registered author.",
  "Extra page charges of ₹1,770 / USD 40 apply for each page beyond the six-page limit.",
];

export const registrationInclusions: string[] = [
  "Conference kit & delegate badge",
  "All keynote & technical sessions",
  "Tea, snacks & working lunch",
  "Conference banquet dinner",
  "IEEE Xplore proceedings access",
];
