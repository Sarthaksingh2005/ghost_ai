import { Liveblocks } from "@liveblocks/node";

const createClient = () => {
  if (!process.env.LIVEBLOCKS_SECRET_KEY) {
    console.warn("LIVEBLOCKS_SECRET_KEY is not defined");
  }

  return new Liveblocks({
    secret: process.env.LIVEBLOCKS_SECRET_KEY || "sk_test_placeholder",
  });
};

declare global {
  var liveblocksNode: ReturnType<typeof createClient> | undefined;
}

export const liveblocks = globalThis.liveblocksNode || createClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.liveblocksNode = liveblocks;
}

const CURSOR_COLORS = [
  "#FF5733", "#33FF57", "#3357FF", "#FF33A8", "#33FFF6",
  "#FF8C33", "#8C33FF", "#33FF8C", "#FF3333", "#33A8FF"
];

export function getUserColor(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CURSOR_COLORS[Math.abs(hash) % CURSOR_COLORS.length];
}
