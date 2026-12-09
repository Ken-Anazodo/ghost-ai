import { errorResponse, getUserId } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { withProjectLifecycleLock } from "@/lib/project-lifecycle";
import {
  isUuid,
  parseProjectName,
  readJsonBody,
} from "@/lib/project-access";

export async function GET() {
  const userId = await getUserId();
  if (!userId) return errorResponse("Unauthorized", 401);

  const projects = await prisma.orm.public.Project.where({ ownerId: userId })
    .orderBy((p) => p.createdAt.desc())
    .all();

  return Response.json({ projects });
}

export async function POST(request: Request) {
  const userId = await getUserId();
  if (!userId) return errorResponse("Unauthorized", 401);

  const body = await readJsonBody(request);
  if (body !== undefined && (typeof body !== "object" || body === null)) {
    return errorResponse("Invalid request body", 400);
  }

  const { id: rawId, name: rawName } = (body ?? {}) as {
    id?: unknown;
    name?: unknown;
  };
  const name = parseProjectName(rawName, { required: false });
  if (name === null) return errorResponse("Invalid project name", 400);

  const data = { ownerId: userId, name, status: "DRAFT" as const };
  if (rawId === undefined) {
    const project = await prisma.orm.public.Project.create(data);
    return Response.json({ project }, { status: 201 });
  }

  // A client may choose the id so it can show the room ID before creating.
  if (typeof rawId !== "string" || !isUuid(rawId)) {
    return errorResponse("Invalid project id", 400);
  }
  const id = rawId.toLowerCase();

  return withProjectLifecycleLock(id, async ({ orm: { public: models } }) => {
    const existing = await models.Project.first({ id });
    if (existing) {
      // A retry by the owner (e.g. after a lost response) completes normally.
      if (existing.ownerId !== userId) {
        return errorResponse("Project already exists", 409);
      }
      return Response.json({ project: existing });
    }

    const deleted = await models.DeletedProject.first({ id });
    if (deleted) {
      return errorResponse(
        "This project was deleted. Close this dialog and create a new one.",
        410,
      );
    }

    const project = await models.Project.create({ ...data, id });
    return Response.json({ project }, { status: 201 });
  });
}
