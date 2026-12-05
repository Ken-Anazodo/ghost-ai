import type { Project } from "@/types/project";

/** Placeholder data until projects are persisted. */
export const MOCK_PROJECTS: Project[] = [
  {
    id: "project-1",
    name: "Payments Platform",
    slug: "payments-platform",
    role: "owner",
  },
  {
    id: "project-2",
    name: "Realtime Chat Service",
    slug: "realtime-chat-service",
    role: "owner",
  },
  {
    id: "project-3",
    name: "Analytics Pipeline",
    slug: "analytics-pipeline",
    role: "collaborator",
  },
];
