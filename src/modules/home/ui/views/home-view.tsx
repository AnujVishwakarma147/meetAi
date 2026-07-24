"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

interface HomeViewProps {
  userName: string;
}

export const HomeView = ({ userName }: HomeViewProps) => {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function onSignOut() {
    setIsSigningOut(true);

    const result = await authClient.signOut();

    if (result.error) {
      setIsSigningOut(false);
      return;
    }

    router.replace("/sign-in");
  }

  return (
    <div className="flex flex-col p-4 gap-y-4">
      <p>Logged in as {userName}</p>
      <Button disabled={isSigningOut} onClick={onSignOut}>
        {isSigningOut ? "Signing out..." : "Sign out"}
      </Button>
    </div>
  );
};
