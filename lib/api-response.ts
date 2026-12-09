import { auth } from "@clerk/nextjs/server";

export function errorResponse(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

/** Returns the signed-in Clerk user ID, or null when unauthenticated. */
export async function getUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}
