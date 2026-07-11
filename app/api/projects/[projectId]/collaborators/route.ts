import { clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { checkProjectAccess } from "@/lib/project-access";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const access = await checkProjectAccess(projectId);

    if (access.isUnauthenticated) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    if (!access.authorized || !access.project) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const collaborators = await prisma.projectCollaborator.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });

    // Enrich with Clerk user data
    const emails = collaborators.map((c) => c.email);
    let clerkUsers: any[] = [];
    
    if (emails.length > 0) {
      try {
        const client = await clerkClient();
        const response = await client.users.getUserList({ emailAddress: emails });
        clerkUsers = response.data;
      } catch (error) {
        console.error("Failed to fetch Clerk users:", error);
      }
    }

    const enriched = collaborators.map((collab) => {
      const clerkUser = clerkUsers.find((u) => 
        u.emailAddresses.some((e: any) => e.emailAddress === collab.email)
      );
      return {
        ...collab,
        user: clerkUser ? {
          name: clerkUser.firstName ? `${clerkUser.firstName} ${clerkUser.lastName || ''}`.trim() : null,
          avatarUrl: clerkUser.imageUrl || null,
        } : null,
      };
    });

    return NextResponse.json(enriched);
  } catch (error) {
    console.error("[COLLABORATORS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const access = await checkProjectAccess(projectId);

    if (access.isUnauthenticated) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    
    // Only owner can invite
    if (!access.project || access.project.ownerId !== access.userId) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await req.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return new NextResponse("Invalid email", { status: 400 });
    }

    const lowerEmail = email.toLowerCase().trim();

    // Prevent adding self
    if (access.emails.includes(lowerEmail)) {
      return new NextResponse("Cannot invite yourself", { status: 400 });
    }

    const collab = await prisma.projectCollaborator.create({
      data: {
        projectId,
        email: lowerEmail,
      },
    });

    return NextResponse.json(collab);
  } catch (error: any) {
    console.error("[COLLABORATORS_POST]", error);
    if (error.code === 'P2002') {
      return new NextResponse("Collaborator already exists", { status: 400 });
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
