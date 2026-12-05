"use client";

import { createContext, useContext } from "react";

import type { ProjectDialogsController } from "@/hooks/use-project-dialogs";

/** Lets editor pages open the dialogs owned by `EditorShell`. */
export const ProjectDialogsContext =
  createContext<ProjectDialogsController | null>(null);

export function useProjectDialogsContext(): ProjectDialogsController {
  const controller = useContext(ProjectDialogsContext);

  if (!controller) {
    throw new Error("useProjectDialogsContext must be used in EditorShell");
  }

  return controller;
}
