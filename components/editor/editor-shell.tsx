"use client";

import { useState, type ReactNode } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectDialogs } from "@/components/editor/project-dialogs";
import { ProjectDialogsContext } from "@/components/editor/project-dialogs-context";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { useProjectDialogs } from "@/hooks/use-project-dialogs";
import { MOCK_PROJECTS } from "@/lib/mock-projects";

interface EditorShellProps {
  children: ReactNode;
}

export function EditorShell({ children }: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const projectDialogs = useProjectDialogs();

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
          projects={MOCK_PROJECTS}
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
