"use client";

import { authClient, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function ComponentName() {
  const router = useRouter();
  const { data } = useSession();
  const username = data?.user.name;

  async function handleSignOut() {
    const { error } = await authClient.signOut();

    if (error) {
      alert("Passwords not matching");
      return;
    }

    router.push("/sign-in");
  }

  return (
    <div className="flex min-h-screen min-w-screen justify-center items-center">
      <div className="flex flex-col gap-4">
        <h1>Demo Page</h1>
        <p>{username}</p>
        <button
          type="submit"
          className="text-white bg-red-400"
          onClick={handleSignOut}
        >
          SignOut
        </button>
      </div>
    </div>
  );
}
