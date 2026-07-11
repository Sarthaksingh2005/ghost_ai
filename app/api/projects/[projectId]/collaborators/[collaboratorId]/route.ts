import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { checkProjectAccess } from "@/lib/project-access";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ projectId: string; collaboratorId: string }> }
) {
  try {
    const { projectId, collaboratorId } = await params;
    const access = await checkProjectAccess(projectId);

    if (access.isUnauthenticated) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    
    // Only owner can remove
    if (!access.project || access.project.ownerId !== access.userId) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const collab = await prisma.projectCollaborator.findUnique({
      where: { id: collaboratorId },
    });

    if (!collab || collab.projectId !== projectId) {
      return new NextResponse("Not Found", { status: 404 });
    }

    await prisma.projectCollaborator.delete({
      where: { id: collaboratorId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[COLLABORATORS_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
