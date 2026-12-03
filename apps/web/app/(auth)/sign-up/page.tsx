"use client";

import { authClient } from "../../../lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  async function handleSignUp() {
    if (!email || !name || !password || !repeatPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== repeatPassword) {
      alert("Passwords not matching");
      return;
    }

    const { error } = await authClient.signUp.email({
      email,
      password,
      name,
      callbackURL: "/demo",
    });

    if (error) {
      alert(error.status + ": " + (error.statusText || error.message));
      return;
    }

    router.push("/");
  }

  return (
    <main className="flex flex-col justify-center items-center min-h-screen">
      <div className="flex flex-col gap-4 p-6 bg-white rounded shadow text-black w-80">
        <h1 className="text-xl font-bold text-center">Sign Up</h1>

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
          <label htmlFor="username" className="text-sm font-medium">
            Username
          </label>
          <input
            type="text"
            name="username"
            id="username"
            className="border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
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

        <div className="flex flex-col gap-1">
          <label htmlFor="repeatPassword" className="text-sm font-medium">
            Repeat Password
          </label>
          <input
            type="password"
            name="repeatPassword"
            id="repeatPassword"
            className="border p-2 rounded"
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
          />
        </div>

        <button
          type="button"
          onClick={handleSignUp}
          className="bg-green-800 text-white p-2 rounded hover:bg-green-700 transition"
        >
          Sign Up
        </button>
      </div>
      <Link href={"/sign-in"} className="mt-4 text-blue-600 underline text-sm">
        Sign In
      </Link>
    </main>
  );
}
