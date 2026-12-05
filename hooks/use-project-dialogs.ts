import { useState } from "react";

import { slugify } from "@/lib/slug";
import type { Project } from "@/types/project";

type DialogState =
  | { type: "create" }
  | { type: "rename"; project: Project }
  | { type: "delete"; project: Project };

/** Dialog, form, and loading state for the project dialogs. */
export function useProjectDialogs() {
  // `dialog` outlives `isOpen` so content stays put during the exit animation.
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function open(next: DialogState, initialName: string) {
    setDialog(next);
    setName(initialName);
    setIsOpen(true);
  }

  function close() {
    if (isLoading) return;
    setIsOpen(false);
  }

  async function submit() {
    if (!dialog || isLoading) return;
    if (dialog.type !== "delete" && !name.trim()) return;

    setIsLoading(true);
    try {
      // Mock only: the project mutation goes here once persistence exists.
      await Promise.resolve();
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  }

  return {
    dialog,
    isOpen,
    name,
    slug: slugify(name),
    isLoading,
    setName,
    openCreate: () => open({ type: "create" }, ""),
    openRename: (project: Project) =>
      open({ type: "rename", project }, project.name),
    openDelete: (project: Project) =>
      open({ type: "delete", project }, ""),
    close,
    submit,
  };
}

export type ProjectDialogsController = ReturnType<typeof useProjectDialogs>;
