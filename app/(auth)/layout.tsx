import { FileText, Ghost, Users, Workflow } from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "AI Architecture Generation",
    description:
      "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Users,
    title: "Real-time Collaboration",
    description:
      "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description:
      "Export a complete Markdown technical spec directly from the canvas graph.",
  },
];

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh flex-1 bg-base lg:grid-cols-2">
      <aside className="hidden flex-col justify-between border-r border-surface-border bg-[color-mix(in_oklab,var(--accent-ai)_14%,var(--bg-surface))] p-12 lg:flex xl:p-20">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand">
            <Ghost className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-copy-primary">
            Ghost AI
          </span>
        </div>

        <div className="max-w-xl">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-copy-primary xl:text-5xl">
            Design systems at the speed of thought.
          </h1>
          <p className="mt-6 text-lg text-copy-muted">
            Describe your architecture in plain English. Ghost AI maps it to a
            shared canvas your whole team can refine in real time.
          </p>

          <ul className="mt-12 space-y-7">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-accent-dim">
                  <Icon className="h-4 w-4 text-brand" />
                </div>
                <div>
                  <p className="text-base font-medium text-copy-primary">
                    {title}
                  </p>
                  <p className="mt-1 text-sm text-copy-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-copy-faint">
          © Ghost AI. All rights reserved.
        </p>
      </aside>

      <main className="flex items-center justify-center p-6">{children}</main>
    </div>
  );
}
