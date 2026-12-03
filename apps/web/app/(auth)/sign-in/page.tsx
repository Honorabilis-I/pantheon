"use client";

import { createAuthClient } from "better-auth/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const authClient = createAuthClient();

export default function SignIn() {
  const router = useRouter();

  async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await authClient.signIn.email({ email, password });
    if (error) {
      alert(error.status + ": Login not possible, check credentials");
    } else {
      router.push("/");
    }
  }

  return (
    <main className="flex flex-col justify-center items-center min-h-screen">
      <form
        onSubmit={handleSignIn}
        className="flex flex-col gap-4 p-6 bg-white rounded shadow text-black w-80"
      >
        <h1 className="text-xl font-bold text-center">Sign In</h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="border p-2 rounded"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="border p-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-green-800 text-white p-2 rounded hover:bg-green-700 transition"
        >
          Sign In
        </button>
      </form>
      <Link href={"/sign-up"} className="mt-4 text-blue-600 underline text-sm">
        Sign Up
      </Link>
    </main>
  );
}
