import { Elysia } from "elysia";
import { authPlugin } from "./modules/auth/hander";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .use(authPlugin)
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
