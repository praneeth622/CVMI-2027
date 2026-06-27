/**
 * Single source of truth for site-wide conference details.
 * NOTE: This is a TEMPLATE populated with placeholder/dummy data for CVMI 2027.
 * Replace the values below with the official details once confirmed.
 */

export const conference = {
  shortName: "CVMI 2027",
  edition: "6th",
  fullName:
    "6th IEEE International Conference on Computer Vision and Machine Intelligence",
  tagline:
    "Advancing intelligent vision technologies for a smarter and sustainable world.",
  description:
    "CVMI 2027 is the 6th IEEE International Conference on Computer Vision and Machine Intelligence, hosted by IIITDM Kancheepuram. It brings together researchers, industry experts, and students to share advances in computer vision, artificial intelligence, deep learning, and machine intelligence through peer-reviewed research and expert networking.",
  url: "https://cvmi2027.iiitdm.ac.in",

  // Dates
  dates: {
    start: "2027-12-09",
    end: "2027-12-11",
    display: "December 9 – 11, 2027",
  },

  // Host & co-organizers
  host: {
    name: "IIITDM Kancheepuram",
    fullName:
      "Indian Institute of Information Technology, Design and Manufacturing, Kancheepuram",
    descriptor:
      "An Institute of National Importance specialised in IT-enabled Design and Manufacturing",
    motto: "Innovate · Design · Create",
  },
  organizers: [
    "IIITDM Kancheepuram",
    "IEEE Madras Section",
    "International Association for Pattern Recognition (IAPR)",
  ],

  // Venue
  venue: {
    name: "IIITDM Kancheepuram",
    addressLines: [
      "Off Vandalur–Kelambakkam Road",
      "Melakkottaiyur, Chennai – 600127",
      "Tamil Nadu, India",
    ],
    city: "Chennai",
    mapQuery: "IIITDM Kancheepuram, Chennai",
    mapEmbed:
      "https://www.google.com/maps?q=IIITDM+Kancheepuram,+Chennai&output=embed",
  },

  // Contact
  contact: {
    email: "cvmi2027@iiitdm.ac.in",
    phone: "+91-44-2747-6300",
    phoneHref: "+914427476300",
  },

  // Publication highlights
  publication: {
    proceedings: "IEEE Xplore",
    indexing: ["Scopus", "DBLP", "Google Scholar"],
  },

  social: {
    twitter: "https://twitter.com/iiitdmofficial",
    linkedin: "https://www.linkedin.com/school/iiitdm/",
    facebook: "https://www.facebook.com/iiitdmofficial",
    youtube: "https://www.youtube.com/@iiitdm",
  },
} as const;

export type Conference = typeof conference;
