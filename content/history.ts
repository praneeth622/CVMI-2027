export type Edition = {
  year: string;
  edition: string;
  host: string;
  location: string;
  current?: boolean;
};

/** Past & current CVMI editions. */
export const history: Edition[] = [
  {
    year: "2021",
    edition: "1st",
    host: "IIIT Allahabad",
    location: "Prayagraj, India",
  },
  {
    year: "2022",
    edition: "2nd",
    host: "IIIT Allahabad",
    location: "Prayagraj, India",
  },
  {
    year: "2023",
    edition: "3rd",
    host: "IIIT Allahabad",
    location: "Prayagraj, India",
  },
  {
    year: "2024",
    edition: "4th",
    host: "IIIT Allahabad",
    location: "Prayagraj, India",
  },
  {
    year: "2026",
    edition: "5th",
    host: "COEP Technological University & IIIT Allahabad",
    location: "Pune, India",
  },
  {
    year: "2027",
    edition: "6th",
    host: "IIITDM Kancheepuram",
    location: "Chennai, India",
    current: true,
  },
];
