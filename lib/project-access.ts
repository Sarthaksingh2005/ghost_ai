import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
export async function getIdentity() {
  const { userId } = await auth();
  const user = await currentUser();
  const emails = user?.emailAddresses.map((e) => e.emailAddress.toLowerCase()) || [];
  return { userId, emails };
}

export async function checkProjectAccess(projectId: string) {
  const { userId, emails } = await getIdentity();
  if (!userId) {
    return { authorized: false, isUnauthenticated: true, project: null };
  }

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      OR: [
        { ownerId: userId },
        { collaborators: { some: { email: { in: emails } } } },
      ],
    },
  });

  if (!project) {
    return { authorized: false, isUnauthenticated: false, project: null };
  }

  return { authorized: true, isUnauthenticated: false, project, userId, emails };
}
