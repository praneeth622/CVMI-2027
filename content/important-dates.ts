export type ImportantDate = {
  label: string;
  date: string; // human-readable
  iso: string; // for ordering / countdown
  highlight?: boolean;
  done?: boolean;
};

/** Placeholder timeline — internally consistent for the 2027 edition. */
export const importantDates: ImportantDate[] = [
  {
    label: "Call for Papers Opens",
    date: "February 2, 2027",
    iso: "2027-02-02",
    done: true,
  },
  {
    label: "Paper Submission Deadline",
    date: "June 15, 2027",
    iso: "2027-06-15",
    highlight: true,
  },
  {
    label: "Notification of Acceptance",
    date: "August 31, 2027",
    iso: "2027-08-31",
  },
  {
    label: "Camera-Ready Submission",
    date: "September 30, 2027",
    iso: "2027-09-30",
  },
  {
    label: "Early-Bird Registration",
    date: "October 15, 2027",
    iso: "2027-10-15",
  },
  {
    label: "Conference Dates",
    date: "December 9 – 11, 2027",
    iso: "2027-12-09",
    highlight: true,
  },
];
