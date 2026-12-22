import { initEdgeStore } from "@edgestore/server";
import { edgestore } from "@edgestore/server/providers/edgestore";

const UPLOAD_ROLES = ["role-reporter", "role-editor", "role-admin"];

const es = initEdgeStore.context().create();

export const edgeStoreRouter = es
  .router({
    publicImages: es
      .imageBucket({ maxSize: 2 * 1024 * 1024, accept: ["image/jpeg", "image/png", "image/webp"] })
      .beforeUpload(({ ctx }) => UPLOAD_ROLES.includes(ctx.roleId)),
  })
  .provider(
    edgestore({
      accessKey: process.env.EDGE_STORE_ACCESS_KEY,
      secretKey: process.env.EDGE_STORE_SECRET_KEY,
    }),
  );
