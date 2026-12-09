import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { slugify } from "@/lib/slug";
import type { Project } from "@/types/project";

type DialogState =
  | { type: "create" }
  | { type: "rename"; project: Project }
  | { type: "delete"; project: Project };

function generateSuffix(): string {
  return Math.random().toString(36).slice(2, 8).padEnd(6, "0");
}

async function request(
  url: string,
  init: RequestInit,
): Promise<Response> {
  const response = await fetch(url, init);
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(body?.error ?? "Request failed");
  }
  return response;
}

/** Dialog state and project mutations (create, rename, delete). */
export function useProjectActions() {
  const router = useRouter();
  const pathname = usePathname();

  // `dialog` outlives `isOpen` so content stays put during the exit animation.
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function open(next: DialogState, initialName: string) {
    setDialog(next);
    setName(initialName);
    setSuffix(generateSuffix());
    setError(null);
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
    setError(null);
    try {
      if (dialog.type === "create") {
        const response = await request("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim() }),
        });
        const { project } = (await response.json()) as {
          project: { id: string };
        };
        setIsOpen(false);
        router.push(`/editor/${project.id}`);
        router.refresh();
      } else if (dialog.type === "rename") {
        await request(`/api/projects/${dialog.project.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim() }),
        });
        setIsOpen(false);
        router.refresh();
      } else {
        await request(`/api/projects/${dialog.project.id}`, {
          method: "DELETE",
        });
        setIsOpen(false);
        if (pathname === `/editor/${dialog.project.id}`) {
          router.replace("/editor");
        }
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const slug = slugify(name);

  return {
    dialog,
    isOpen,
    name,
    slug,
    roomId: slug ? `${slug}-${suffix}` : "",
    isLoading,
    error,
    setName,
    openCreate: () => open({ type: "create" }, ""),
    openRename: (project: Project) =>
      open({ type: "rename", project }, project.name),
    openDelete: (project: Project) => open({ type: "delete", project }, ""),
    close,
    submit,
  };
}

export type ProjectActionsController = ReturnType<typeof useProjectActions>;
