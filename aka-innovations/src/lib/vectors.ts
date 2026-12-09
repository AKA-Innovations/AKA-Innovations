export const VECTOR_GRAPHIC_KEYS = [
  "cms-web",
  "ai-agent",
  "mobile-schedule",
  "cloud-microservices",
  "design-system",
  "clinical-telemetry",
] as const;

export type VectorGraphicKey = (typeof VECTOR_GRAPHIC_KEYS)[number];

export const VECTOR_GRAPHIC_OPTIONS: { value: VectorGraphicKey; label: string }[] = [
  { value: "cms-web", label: "CMS & Web Platform Architecture" },
  { value: "ai-agent", label: "AI Agent Pipeline & Nodes" },
  { value: "mobile-schedule", label: "Mobile Schedule & Attendance App" },
  { value: "cloud-microservices", label: "Cloud API & Microservices" },
  { value: "design-system", label: "Design System & Color Tokens" },
  { value: "clinical-telemetry", label: "Clinical Telemetry & Healthcare" },
];
