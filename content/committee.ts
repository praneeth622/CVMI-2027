export type Member = {
  name: string;
  role?: string;
  affiliation: string;
  image?: string;
};

export type CommitteeGroup = {
  id: string;
  title: string;
  members: Member[];
};

/** Dummy committee — all names are placeholders. */
export const committee: CommitteeGroup[] = [
  {
    id: "patrons",
    title: "Patrons",
    members: [
      {
        name: "Prof. A. Ramaswamy",
        role: "Chief Patron",
        affiliation: "Director, IIITDM Kancheepuram",
      },
      {
        name: "Prof. K. Venkatesan",
        role: "Patron",
        affiliation: "Dean (Research), IIITDM Kancheepuram",
      },
      {
        name: "Prof. S. Lakshmi",
        role: "Patron",
        affiliation: "Chair, IEEE Madras Section",
      },
    ],
  },
  {
    id: "general-chairs",
    title: "General Chairs",
    members: [
      {
        name: "Prof. R. Krishnan",
        affiliation: "IIITDM Kancheepuram",
      },
      {
        name: "Prof. Neha Gupta",
        affiliation: "IIIT Allahabad",
      },
      {
        name: "Prof. David Müller",
        affiliation: "Technical University of Munich",
      },
    ],
  },
  {
    id: "program-chairs",
    title: "Program Chairs",
    members: [
      {
        name: "Dr. Vikram Sundaram",
        affiliation: "IIITDM Kancheepuram",
      },
      {
        name: "Dr. Aisha Rahman",
        affiliation: "IIT Hyderabad",
      },
      {
        name: "Dr. Chen Wei",
        affiliation: "Nanyang Technological University",
      },
    ],
  },
  {
    id: "organizing-chairs",
    title: "Organizing Chairs",
    members: [
      {
        name: "Dr. Meenakshi Rao",
        affiliation: "IIITDM Kancheepuram",
      },
      {
        name: "Dr. Suresh Babu",
        affiliation: "IIITDM Kancheepuram",
      },
      {
        name: "Dr. Pooja Menon",
        affiliation: "IIITDM Kancheepuram",
      },
    ],
  },
  {
    id: "advisory",
    title: "Advisory Committee",
    members: [
      { name: "Prof. James Anderson", affiliation: "University of Oxford" },
      { name: "Prof. Maria Santos", affiliation: "INRIA, France" },
      { name: "Prof. Hiroshi Yamamoto", affiliation: "Kyoto University" },
      { name: "Prof. Anil Kumar", affiliation: "IISc Bangalore" },
      { name: "Prof. Sofia Rossi", affiliation: "Politecnico di Milano" },
      { name: "Prof. Wei Zhang", affiliation: "Tsinghua University" },
    ],
  },
];
