import { createEdgeStoreNextHandler } from "@edgestore/server/adapters/next/app";
import { getCurrentUser } from "@/lib/currentUser";
import { edgeStoreRouter } from "@/lib/edgestoreRouter";

async function createContext() {
  const user = await getCurrentUser();
  return { userId: user?.id || "", roleId: user?.roleId || "" };
}

const handler = createEdgeStoreNextHandler({ router: edgeStoreRouter, createContext });

export { handler as GET, handler as POST };
