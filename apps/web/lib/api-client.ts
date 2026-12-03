import { createApiClient } from "@repo/treaty";

const API_SERVER_URL = process.env.NEXT_PUBLIC_API_SERVER_URL;

if (!API_SERVER_URL) {
  throw new Error("Missing NEXT_PUBLIC_API_SERVER_URL");
}

export const apiClient = createApiClient(API_SERVER_URL);
