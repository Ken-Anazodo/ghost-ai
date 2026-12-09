import { errorResponse, getUserId } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { withProjectLifecycleLock } from "@/lib/project-lifecycle";
import {
  checkProjectOwner,
  isUuid,
  parseProjectName,
  readJsonBody,
} from "@/lib/project-access";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  const userId = await getUserId();
  if (!userId) return errorResponse("Unauthorized", 401);

  const { projectId } = await params;
  if (!isUuid(projectId)) return errorResponse("Project not found", 404);

  const body = await readJsonBody(request);
  if (typeof body !== "object" || body === null) {
    return errorResponse("Invalid request body", 400);
  }
  const name = parseProjectName((body as { name?: unknown }).name, {
    required: true,
  });
  if (name === null) return errorResponse("Invalid project name", 400);

  const access = await checkProjectOwner(projectId, userId);
  if (!access.ok) {
    return errorResponse(
      access.status === 403 ? "Forbidden" : "Project not found",
      access.status,
    );
  }

  const project = await prisma.orm.public.Project.where({
    id: projectId,
    ownerId: userId,
  }).update({ name });

  if (!project) return errorResponse("Project not found", 404);
  return Response.json({ project });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  const userId = await getUserId();
  if (!userId) return errorResponse("Unauthorized", 401);

  const { projectId } = await params;
  if (!isUuid(projectId)) return errorResponse("Project not found", 404);

  return withProjectLifecycleLock(projectId, async ({ orm: { public: models } }) => {
    const project = await models.Project.select("ownerId").first({ id: projectId });
    if (!project) return errorResponse("Project not found", 404);
    if (project.ownerId !== userId) return errorResponse("Forbidden", 403);

    const deleted = await models.Project.where({
      id: projectId,
      ownerId: userId,
    }).delete();
    if (deleted) await models.DeletedProject.create({ id: projectId });

    return new Response(null, { status: 204 });
  });
}
