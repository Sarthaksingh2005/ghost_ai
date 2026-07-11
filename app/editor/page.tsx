import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { EditorClient } from "./editor-client";

export default async function EditorPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  const emails = user?.emailAddresses.map((e) => e.emailAddress) || [];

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

  // Serialize Date objects to ISO strings for Safe Client Component transport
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
    />
  );
}
