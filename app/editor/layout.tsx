import { Suspense, type ReactNode } from "react";

import { EditorShell } from "@/components/editor/editor-shell";
import { getUserId } from "@/lib/api-response";
import { getUserProjects } from "@/lib/projects";

export default function EditorLayout({ children }: LayoutProps<"/editor">) {
  return (
    <Suspense fallback={null}>
      <EditorLayoutContent>{children}</EditorLayoutContent>
    </Suspense>
  );
}

async function EditorLayoutContent({ children }: { children: ReactNode }) {
  const userId = await getUserId();
  const { owned, shared } = userId
    ? await getUserProjects(userId)
    : { owned: [], shared: [] };

  return (
    <EditorShell ownedProjects={owned} sharedProjects={shared}>
      {children}
    </EditorShell>
  );
}
