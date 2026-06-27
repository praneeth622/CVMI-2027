export type Track = {
  id: string;
  title: string;
  summary: string;
  topics: string[];
};

export const tracks: Track[] = [
  {
    id: "ai-intelligence",
    title: "AI & Machine Intelligence",
    summary:
      "Foundational and applied advances in learning systems, trustworthy AI, and computational intelligence.",
    topics: [
      "Machine & Deep Learning",
      "Generative Models & Diffusion",
      "Trustworthy & Explainable AI",
      "Biometrics & Deepfake Detection",
      "Self-Supervised Learning",
      "Federated & Edge Learning",
    ],
  },
  {
    id: "recognition-processing",
    title: "Recognition & Processing",
    summary:
      "Perception pipelines spanning imaging, recognition, and large-scale visual understanding.",
    topics: [
      "Object & Action Recognition",
      "Facial Analysis & Recognition",
      "Medical Image Analysis",
      "Autonomous Driving Perception",
      "Document & Handwriting Analysis",
      "Image & Video Compression",
    ],
  },
  {
    id: "advanced-vision",
    title: "Advanced Vision",
    summary:
      "Next-generation vision research across scenes, sensors, and multimodal interaction.",
    topics: [
      "Scene Understanding & Segmentation",
      "Remote Sensing & Earth Observation",
      "3D Vision & Reconstruction",
      "Vision-Language Models",
      "Human-Computer Interaction",
      "Video Analytics & Surveillance",
    ],
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Systems",
    summary:
      "Embodied and sensor-driven intelligence for robotics, healthcare, and sustainability.",
    topics: [
      "Robotic Vision & Navigation",
      "Brain-Computer Interfaces",
      "Sensor Fusion & IoT",
      "AI for Sustainability & Climate",
      "Smart Manufacturing & Industry 4.0",
      "Assistive & Healthcare Systems",
    ],
  },
];
