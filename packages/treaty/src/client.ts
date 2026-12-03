import { treaty } from "@elysia/eden";
import type { Treaty } from "@elysia/eden/treaty2";
import type { App } from "@repo/api";

export type ApiClient = Treaty.Create<App>;

export const createApiClient = (apiUrl: string): ApiClient => {
  return treaty<App>(apiUrl, {
    fetch: { credentials: "include" },
  });
};
