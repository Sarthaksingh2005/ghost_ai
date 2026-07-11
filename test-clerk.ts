import { clerkClient } from "@clerk/nextjs/server";
async function test() {
  try {
    const client = await clerkClient();
    const res = await client.users.getUserList({ emailAddress: ["test@example.com"] });
    console.log("Success:", res.data.map(u => u.firstName));
  } catch (e) {
    console.error("Error:", e);
  }
}
test();
