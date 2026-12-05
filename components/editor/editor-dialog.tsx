import type { ComponentProps, ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface EditorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** Action buttons rendered in the footer, right-aligned. */
  footer?: ReactNode;
  children?: ReactNode;
  /** Element to focus when the dialog opens. */
  initialFocus?: ComponentProps<typeof DialogContent>["initialFocus"];
}

/**
 * Shared dialog shell for editor dialogs: title, optional description,
 * optional body, and footer actions, styled with the Ghost AI tokens.
 */
export function EditorDialog({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
  initialFocus,
}: EditorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        initialFocus={initialFocus}
        className="gap-5 rounded-3xl border border-surface-border bg-elevated/95 p-6 text-copy-primary ring-0 shadow-2xl backdrop-blur-md sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-base text-copy-primary">
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription className="text-copy-muted">
              {description}
            </DialogDescription>
          ) : null}
        </DialogHeader>

        {children}

        {footer ? (
          <DialogFooter className="-mx-6 -mb-6 rounded-b-3xl border-surface-border bg-surface px-6 py-4">
            {footer}
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
