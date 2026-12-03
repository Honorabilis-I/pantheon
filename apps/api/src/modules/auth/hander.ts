import { Elysia } from "elysia";

import { auth } from "@repo/auth";

export const authPlugin = new Elysia({ prefix: "/api/auth" }).all(
  "/*",
  ({ request }) => auth.handler(request),
);
