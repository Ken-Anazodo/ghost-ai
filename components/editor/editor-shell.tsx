"use client";

import { useState, type ReactNode } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectDialogs } from "@/components/editor/project-dialogs";
import { ProjectDialogsContext } from "@/components/editor/project-dialogs-context";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { useProjectActions } from "@/hooks/use-project-actions";
import type { Project } from "@/types/project";

interface EditorShellProps {
  ownedProjects: Project[];
  sharedProjects: Project[];
  children: ReactNode;
}

export function EditorShell({
  ownedProjects,
  sharedProjects,
  children,
}: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const projectDialogs = useProjectActions();

  return (
    <ProjectDialogsContext.Provider value={projectDialogs}>
      <div className="flex h-dvh flex-col bg-base">
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
        />
        {isSidebarOpen ? (
          <div
            aria-hidden="true"
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-base/70 md:hidden"
          />
        ) : null}
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          ownedProjects={ownedProjects}
          sharedProjects={sharedProjects}
          onCreateProject={projectDialogs.openCreate}
          onRenameProject={projectDialogs.openRename}
          onDeleteProject={projectDialogs.openDelete}
        />
        <main className="relative min-h-0 flex-1 overflow-hidden">
          {children}
        </main>
        <ProjectDialogs controller={projectDialogs} />
      </div>
    </ProjectDialogsContext.Provider>
  );
}
