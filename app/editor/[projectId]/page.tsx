import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { EditorClient } from "../editor-client";

interface WorkspacePageProps {
  params: Promise<{ projectId: string }>;
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const { projectId } = await params;

  const user = await currentUser();
  const emails = user?.emailAddresses.map((e) => e.emailAddress) || [];

  // Fetch all projects for the sidebar
  const ownedProjects = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  const sharedProjects = await prisma.project.findMany({
    where: {
      collaborators: { some: { email: { in: emails } } },
      ownerId: { not: userId },
    },
    orderBy: { createdAt: "desc" },
  });

  // Verify access to the active project
  const activeProject = await prisma.project.findFirst({
    where: {
      id: projectId,
      OR: [
        { ownerId: userId },
        { collaborators: { some: { email: { in: emails } } } },
      ],
    },
  });

  if (!activeProject) {
    notFound();
  }

  // Serialize Date objects to ISO strings for safe Client Component transport
  const serialize = (p: any) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  });

  return (
    <EditorClient
      myProjects={ownedProjects.map(serialize)}
      sharedProjects={sharedProjects.map(serialize)}
      userId={userId}
      activeProject={serialize(activeProject)}
    />
  );
}
