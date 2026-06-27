export type Speaker = {
  id: string;
  name: string;
  role: "Keynote" | "Invited";
  title: string; // designation
  affiliation: string;
  talk: string;
  bio: string;
  // image lives in /public/images/speakers; fallback initials used if missing
  image?: string;
};

/** Dummy speaker line-up — names and talks are placeholders. */
export const speakers: Speaker[] = [
  {
    id: "elena-marquez",
    name: "Prof. Elena Márquez",
    role: "Keynote",
    title: "Professor of Computer Vision",
    affiliation: "ETH Zürich, Switzerland",
    talk: "Foundation Models for Open-World Visual Perception",
    bio: "Leads research on large-scale self-supervised representation learning and open-vocabulary scene understanding.",
  },
  {
    id: "rohan-iyer",
    name: "Dr. Rohan Iyer",
    role: "Keynote",
    title: "Distinguished Scientist",
    affiliation: "Google DeepMind, London",
    talk: "Multimodal Reasoning: Bridging Vision and Language at Scale",
    bio: "Works on vision-language models and embodied reasoning agents deployed in real-world products.",
  },
  {
    id: "akiko-tanaka",
    name: "Prof. Akiko Tanaka",
    role: "Keynote",
    title: "Director, Medical Imaging Lab",
    affiliation: "University of Tokyo, Japan",
    talk: "Trustworthy AI for Clinical Diagnostic Imaging",
    bio: "Pioneers reliable and interpretable deep learning methods for radiology and histopathology.",
  },
  {
    id: "samuel-okoro",
    name: "Dr. Samuel Okoro",
    role: "Keynote",
    title: "Principal Research Lead",
    affiliation: "Microsoft Research, Redmond",
    talk: "Efficient On-Device Vision for the Next Billion Users",
    bio: "Focuses on model compression, edge inference, and equitable AI for low-resource settings.",
  },
  {
    id: "priya-nair",
    name: "Prof. Priya Nair",
    role: "Invited",
    title: "Professor of Robotics",
    affiliation: "IIT Madras, India",
    talk: "Vision-Guided Autonomy for Field Robotics",
    bio: "Researches perception and navigation for agricultural and disaster-response robots.",
  },
  {
    id: "lukas-berger",
    name: "Dr. Lukas Berger",
    role: "Invited",
    title: "Head of Perception",
    affiliation: "NVIDIA, Germany",
    talk: "Synthetic Data and Sim-to-Real for Autonomous Systems",
    bio: "Builds large-scale simulation and synthetic data pipelines for autonomous driving.",
  },
  {
    id: "mei-lin-chen",
    name: "Prof. Mei-Lin Chen",
    role: "Invited",
    title: "Associate Professor",
    affiliation: "National University of Singapore",
    talk: "Remote Sensing Foundation Models for Climate Resilience",
    bio: "Develops geospatial AI for environmental monitoring and sustainability.",
  },
  {
    id: "arjun-deshpande",
    name: "Dr. Arjun Deshpande",
    role: "Invited",
    title: "Senior Applied Scientist",
    affiliation: "Amazon Science, Bengaluru",
    talk: "Generative Vision in Production: Lessons from Scale",
    bio: "Applies diffusion and generative models to large-scale visual commerce applications.",
  },
];
