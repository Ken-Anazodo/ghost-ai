import type { LucideIcon } from "lucide-react";
import {
  FolderOpen,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Project } from "@/types/project";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onCreateProject: () => void;
  onRenameProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
}

export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  onCreateProject,
  onRenameProject,
  onDeleteProject,
}: ProjectSidebarProps) {
  const ownedProjects = projects.filter((project) => project.role === "owner");
  const sharedProjects = projects.filter(
    (project) => project.role === "collaborator",
  );

  return (
    <aside
      aria-label="Projects"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={cn(
        "fixed top-17 bottom-3 left-3 z-40 flex w-72 flex-col rounded-2xl border border-surface-border bg-surface/90 shadow-2xl backdrop-blur-md transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+0.75rem)]",
      )}
    >
      <div className="flex items-center justify-between border-b border-surface-border px-4 py-3">
        <h2 className="text-sm font-medium text-copy-primary">Projects</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close sidebar"
          className="text-copy-muted hover:text-copy-primary"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="min-h-0 flex-1 px-3 pt-3">
        <TabsList className="w-full">
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-projects" className="flex min-h-0">
          {ownedProjects.length > 0 ? (
            <ProjectList
              projects={ownedProjects}
              onRename={onRenameProject}
              onDelete={onDeleteProject}
            />
          ) : (
            <SidebarEmptyState
              icon={FolderOpen}
              title="No projects yet"
              description="Projects you create will appear here."
            />
          )}
        </TabsContent>
        <TabsContent value="shared" className="flex min-h-0">
          {sharedProjects.length > 0 ? (
            <ProjectList
              projects={sharedProjects}
              onRename={onRenameProject}
              onDelete={onDeleteProject}
            />
          ) : (
            <SidebarEmptyState
              icon={Users}
              title="Nothing shared yet"
              description="Projects shared with you will appear here."
            />
          )}
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-3">
        <Button
          size="lg"
          onClick={onCreateProject}
          className="w-full rounded-xl"
        >
          <Plus className="h-5 w-5" />
          New Project
        </Button>
      </div>
    </aside>
  );
}

interface ProjectListProps {
  projects: Project[];
  onRename: (project: Project) => void;
  onDelete: (project: Project) => void;
}

function ProjectList({ projects, onRename, onDelete }: ProjectListProps) {
  return (
    <ScrollArea className="min-h-0 flex-1">
      <ul className="flex flex-col gap-1">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex min-h-9 items-center gap-1 rounded-xl py-1 pr-1 pl-3 hover:bg-subtle"
          >
            <span className="min-w-0 flex-1 truncate text-sm text-copy-secondary">
              {project.name}
            </span>
            {project.role === "owner" ? (
              <>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onRename(project)}
                  aria-label={`Rename ${project.name}`}
                  className="text-copy-muted hover:text-copy-primary"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onDelete(project)}
                  aria-label={`Delete ${project.name}`}
                  className="text-copy-muted hover:text-state-error"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}

interface SidebarEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

function SidebarEmptyState({
  icon: Icon,
  title,
  description,
}: SidebarEmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 text-center">
      <Icon className="h-8 w-8 text-copy-faint" />
      <p className="text-sm font-medium text-copy-secondary">{title}</p>
      <p className="text-xs text-copy-muted">{description}</p>
    </div>
  );
}
