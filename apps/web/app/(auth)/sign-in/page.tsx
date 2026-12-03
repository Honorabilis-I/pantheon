"use client";

import { authClient } from "../../../lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignIn() {
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    const { error } = await authClient.signIn.email({ email, password });
    if (error) {
      alert(error.status + ": Login not possible, check credentials");
    } else {
      router.push("/");
    }
  }

  return (
    <main className="flex flex-col justify-center items-center min-h-screen">
      <div className="flex flex-col gap-4 p-6 bg-white rounded shadow text-black w-80">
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="button"
          onClick={handleSignIn}
          className="bg-green-800 text-white p-2 rounded hover:bg-green-700 transition"
        >
          Sign In
        </button>
      </div>
      <Link href={"/sign-up"} className="mt-4 text-blue-600 underline text-sm">
        Sign Up
      </Link>
    </main>
  );
}
