import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { EditorClient } from "../editor-client";
import { checkProjectAccess } from "@/lib/project-access";
import { AccessDenied } from "@/components/editor/access-denied";

interface WorkspacePageProps {
  params: Promise<{ projectId: string }>;
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { projectId } = await params;

  const { authorized, isUnauthenticated, project: activeProject, userId, emails } = await checkProjectAccess(projectId);

  if (isUnauthenticated) {
    redirect("/sign-in");
  }

  if (!authorized || !activeProject) {
    return <AccessDenied />;
  }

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
      userId={userId!}
      activeProject={serialize(activeProject)}
    />
  );
}
