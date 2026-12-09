import { prisma } from "@/lib/prisma";

export const DEFAULT_PROJECT_NAME = "Untitled Project";
export const MAX_PROJECT_NAME_LENGTH = 100;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

export type OwnershipResult =
  | { ok: true }
  | { ok: false; status: 404 | 403 };

/** Checks that a project exists and belongs to the given user. */
export async function checkProjectOwner(
  projectId: string,
  userId: string,
): Promise<OwnershipResult> {
  const project = await prisma.orm.public.Project.select("id", "ownerId").first({
    id: projectId,
  });

  if (!project) return { ok: false, status: 404 };
  if (project.ownerId !== userId) return { ok: false, status: 403 };
  return { ok: true };
}

/** Parses a project name from unknown input. Returns null when invalid. */
export function parseProjectName(
  value: unknown,
  { required }: { required: boolean },
): string | null {
  if (value === undefined || value === null) {
    return required ? null : DEFAULT_PROJECT_NAME;
  }
  if (typeof value !== "string") return null;

  const name = value.trim();
  if (name.length === 0) return required ? null : DEFAULT_PROJECT_NAME;
  if (name.length > MAX_PROJECT_NAME_LENGTH) return null;
  return name;
}

/** Returns undefined when there is no body, and null when it isn't valid JSON. */
export async function readJsonBody(request: Request): Promise<unknown> {
  try {
    const text = await request.text();
    return text === "" ? undefined : JSON.parse(text);
  } catch {
    return null;
  }
}
