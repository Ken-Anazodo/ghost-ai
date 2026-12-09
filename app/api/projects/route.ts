import { errorResponse, getUserId } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { parseProjectName, readJsonBody } from "@/lib/project-access";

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

  const rawName = (body as { name?: unknown } | undefined)?.name;
  const name = parseProjectName(rawName, { required: false });
  if (name === null) return errorResponse("Invalid project name", 400);

  const project = await prisma.orm.public.Project.create({
    ownerId: userId,
    name,
    status: "DRAFT",
  });

  return Response.json({ project }, { status: 201 });
}
