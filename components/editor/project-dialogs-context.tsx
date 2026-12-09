"use client";

import { createContext, useContext } from "react";

import type { ProjectActionsController } from "@/hooks/use-project-actions";

/** Lets editor pages open the dialogs owned by `EditorShell`. */
export const ProjectDialogsContext =
  createContext<ProjectActionsController | null>(null);

export function useProjectDialogsContext(): ProjectActionsController {
  const controller = useContext(ProjectDialogsContext);

  if (!controller) {
    throw new Error("useProjectDialogsContext must be used in EditorShell");
  }

  return controller;
}
