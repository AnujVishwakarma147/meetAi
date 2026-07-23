"use client";
import { FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  const { data: session, isPending: isSessionPending } =
    authClient.useSession();

  const [name, setName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const { error } = await authClient.signUp.email({
      name,
      email: signUpEmail,
      password: signUpPassword,
    });

    if (error) {
      setMessage(error.message ?? "User could not be created.");
      setIsSubmitting(false);
      return;
    }

    setMessage("User created and logged in successfully.");
    setIsSubmitting(false);
  };

  const onLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const { error } = await authClient.signIn.email({
      email: loginEmail,
      password: loginPassword,
    });

    if (error) {
      setMessage(error.message ?? "Invalid email or password.");
      setIsSubmitting(false);
      return;
    }

    setMessage("Logged in successfully.");
    setIsSubmitting(false);
  };

  const onSignOut = async () => {
    setIsSubmitting(true);
    await authClient.signOut();
    setMessage("");
    setIsSubmitting(false);
  };

  if (isSessionPending) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <p className="text-sm text-muted-foreground">Loading session…</p>
      </main>
    );
  }

  if (session) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 p-8">
        <h1 className="text-3xl font-semibold">
          Logged in as {session.user.name}
        </h1>
        <Button
          className="h-14 w-full text-lg"
          disabled={isSubmitting}
          onClick={onSignOut}
        >
          {isSubmitting ? "Signing out…" : "Sign out"}
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-14 p-8">
      <form className="flex flex-col gap-5" onSubmit={onSignUp}>
        <Input
          autoComplete="name"
          className="h-14 text-base"
          onChange={(event) => setName(event.target.value)}
          placeholder="Name"
          required
          value={name}
        />
        <Input
          autoComplete="email"
          className="h-14 text-base"
          onChange={(event) => setSignUpEmail(event.target.value)}
          placeholder="Email"
          required
          type="email"
          value={signUpEmail}
        />
        <Input
          autoComplete="new-password"
          className="h-14 text-base"
          minLength={8}
          onChange={(event) => setSignUpPassword(event.target.value)}
          placeholder="Password"
          required
          type="password"
          value={signUpPassword}
        />
        <Button className="h-14 text-lg" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Please wait…" : "Create user"}
        </Button>
      </form>

      <form className="flex flex-col gap-5" onSubmit={onLogin}>
        <Input
          autoComplete="email"
          className="h-14 text-base"
          onChange={(event) => setLoginEmail(event.target.value)}
          placeholder="Email"
          required
          type="email"
          value={loginEmail}
        />
        <Input
          autoComplete="current-password"
          className="h-14 text-base"
          onChange={(event) => setLoginPassword(event.target.value)}
          placeholder="Password"
          required
          type="password"
          value={loginPassword}
        />
        <Button className="h-14 text-lg" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Please wait…" : "Login"}
        </Button>
      </form>

      {message && (
        <p aria-live="polite" className="text-center text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </main>
  );
}
