export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * IIITDM Kancheepuram campus photography.
 * Source: Wikimedia Commons, © Sharath C (User:SharathC01), licensed CC BY-SA 4.0.
 * Replace with the institute's own high-resolution photography for the final site.
 */
export const heroImage = {
  src: "/images/campus/campus-main.jpg",
  alt: "IIITDM Kancheepuram main academic campus buildings against an open sky",
};

export const campusGallery: GalleryImage[] = [
  {
    src: "/images/campus/campus-main.jpg",
    alt: "IIITDM Kancheepuram academic blocks",
    caption: "Academic Campus",
  },
  {
    src: "/images/campus/hostel-1.jpg",
    alt: "Ashwatha Hostel block at IIITDM Kancheepuram",
    caption: "Ashwatha Hostel",
  },
  {
    src: "/images/campus/hostel-2.jpg",
    alt: "Student residential block at IIITDM Kancheepuram",
    caption: "Residential Campus",
  },
];

export const imageCredit =
  "Campus photography: Sharath C, via Wikimedia Commons (CC BY-SA 4.0).";
