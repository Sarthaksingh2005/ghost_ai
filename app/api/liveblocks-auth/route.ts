import { liveblocks, getUserColor } from "@/lib/liveblocks";
import { checkProjectAccess, getIdentity } from "@/lib/project-access";
import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { room } = body;

    if (!room) {
      return new NextResponse("Missing room", { status: 400 });
    }

    const { userId, emails } = await getIdentity();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // 2. Verify project access using the existing access helper
    const access = await checkProjectAccess(room);
    if (!access.authorized || !access.project) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    // 3. Ensure the Liveblocks room exists (create only if needed)
    try {
      await liveblocks.getRoom(room);
    } catch (e: any) {
      // Create the room if it does not exist (e.g. 404 error)
      if (e.status === 404 || e.message?.includes("not found")) {
        await liveblocks.createRoom(room, {
          defaultAccesses: [], // Access granted via session token
          metadata: {
            projectName: access.project.name,
          }
        });
      }
    }

    // 4. Return a session token with user name, avatar, generated cursor color
    const client = await clerkClient();
    const clerkUser = await client.users.getUser(userId);

    const name = clerkUser.firstName
      ? `${clerkUser.firstName} ${clerkUser.lastName || ''}`.trim()
      : (emails[0] || "Anonymous");

    const session = liveblocks.prepareSession(userId, {
      userInfo: {
        name,
        avatar: clerkUser.imageUrl,
        color: getUserColor(userId),
      },
    });

    session.allow(room, session.FULL_ACCESS);

    const { status, body: sessionBody } = await session.authorize();
    return new Response(sessionBody, { status });
  } catch (error) {
    console.error("[LIVEBLOCKS_AUTH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
