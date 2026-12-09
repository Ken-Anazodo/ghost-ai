import { currentUser } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import type { Project } from "@/types/project";

export interface UserProjects {
  owned: Project[];
  shared: Project[];
}

/** Lists projects the user owns and projects shared with their email. */
export async function getUserProjects(userId: string): Promise<UserProjects> {
  const user = await currentUser();
  const emails = (user?.emailAddresses ?? [])
    .filter((address) => address.verification?.status === "verified")
    .map((address) => address.emailAddress.toLowerCase());

  const owned = await prisma.orm.public.Project.where({ ownerId: userId })
    .orderBy((p) => p.createdAt.desc())
    .all();

  const collaborations =
    emails.length > 0
      ? await prisma.orm.public.ProjectCollaborator.where((c) =>
          c.email.in(emails),
        ).all()
      : [];

  const sharedIds = [...new Set(collaborations.map((c) => c.projectId))];
  const shared =
    sharedIds.length > 0
      ? await prisma.orm.public.Project.where((p) => p.id.in(sharedIds))
          .orderBy((p) => p.createdAt.desc())
          .all()
      : [];

  const toProject = (
    project: { id: string; name: string },
    role: Project["role"],
  ): Project => ({
    id: project.id,
    name: project.name,
    slug: slugify(project.name),
    role,
  });

  return {
    owned: owned.map((project) => toProject(project, "owner")),
    shared: shared
      .filter((project) => project.ownerId !== userId)
      .map((project) => toProject(project, "collaborator")),
  };
}
