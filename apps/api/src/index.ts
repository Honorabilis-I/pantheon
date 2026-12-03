import { Elysia } from "elysia";
import { authPlugin } from "./modules/auth/hander";
import cors from "@elysia/cors";

const app = new Elysia()
  .use(
    cors({
      origin: process.env.WEB_SERVER_URL?.replace(/\/$/, ""),
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    }),
  )
  .use(authPlugin)
  .onError(({ code, error, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;
      return {
        success: false,
        message: "Not found",
        error: "NOT_FOUND",
      };
    }

    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      set.status = 401;
      return {
        success: false,
        message: "Not logged in",
        error: "UNAUTHORIZED",
      };
    }

    set.status = 500;
    return {
      success: false,
      message: "Internal server error",
      error: "INTERNAL_SERVER_ERROR",
    };
  })
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
