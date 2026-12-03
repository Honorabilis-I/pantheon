import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@repo/database";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "sqlite",
  }),
  trustedOrigins: process.env.WEB_SERVER_URL
    ? [process.env.WEB_SERVER_URL.replace(/\/$/, "")]
    : [],
  emailAndPassword: {
    enabled: true,
  },
});
