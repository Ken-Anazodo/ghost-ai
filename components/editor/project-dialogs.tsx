import { useRef, type FormEvent } from "react";

import { EditorDialog } from "@/components/editor/editor-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProjectDialogsController } from "@/hooks/use-project-dialogs";

const CREATE_FORM_ID = "create-project-form";
const RENAME_FORM_ID = "rename-project-form";

interface ProjectDialogsProps {
  controller: ProjectDialogsController;
}

export function ProjectDialogs({ controller }: ProjectDialogsProps) {
  const { dialog, isOpen, name, slug, isLoading, setName, close, submit } =
    controller;
  const createInputRef = useRef<HTMLInputElement>(null);
  const renameInputRef = useRef<HTMLInputElement>(null);

  const project = dialog && dialog.type !== "create" ? dialog.project : null;
  const canSubmitName = name.trim().length > 0 && !isLoading;

  function handleOpenChange(open: boolean) {
    if (!open) close();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  const cancelButton = (
    <Button variant="outline" onClick={close} disabled={isLoading}>
      Cancel
    </Button>
  );

  return (
    <>
      <EditorDialog
        open={isOpen && dialog?.type === "create"}
        onOpenChange={handleOpenChange}
        initialFocus={createInputRef}
        title="Create Project"
        description="Name your new architecture workspace."
        footer={
          <>
            {cancelButton}
            <Button
              type="submit"
              form={CREATE_FORM_ID}
              disabled={!canSubmitName}
            >
              Create Project
            </Button>
          </>
        }
      >
        <form
          id={CREATE_FORM_ID}
          onSubmit={handleSubmit}
          className="flex flex-col gap-2"
        >
          <Input
            ref={createInputRef}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Project name"
            aria-label="Project name"
            autoComplete="off"
            className="rounded-xl"
          />
          <p className="text-xs break-all text-copy-muted">
            Slug:{" "}
            <span className="font-mono text-copy-secondary">{slug || "—"}</span>
          </p>
        </form>
      </EditorDialog>

      <EditorDialog
        open={isOpen && dialog?.type === "rename"}
        onOpenChange={handleOpenChange}
        initialFocus={renameInputRef}
        title="Rename Project"
        description={`Current name: ${project?.name ?? ""}`}
        footer={
          <>
            {cancelButton}
            <Button
              type="submit"
              form={RENAME_FORM_ID}
              disabled={!canSubmitName}
            >
              Rename
            </Button>
          </>
        }
      >
        <form id={RENAME_FORM_ID} onSubmit={handleSubmit}>
          <Input
            ref={renameInputRef}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label="Project name"
            autoComplete="off"
            className="rounded-xl"
          />
        </form>
      </EditorDialog>

      <EditorDialog
        open={isOpen && dialog?.type === "delete"}
        onOpenChange={handleOpenChange}
        title="Delete Project"
        description={`Delete “${project?.name ?? ""}”? This action cannot be undone.`}
        footer={
          <>
            {cancelButton}
            <Button
              variant="destructive"
              onClick={() => void submit()}
              disabled={isLoading}
            >
              Delete
            </Button>
          </>
        }
      />
    </>
  );
}
