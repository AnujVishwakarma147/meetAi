"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

type SocialProvider = "google" | "github";

const benefits = [
  "AI meeting summaries in seconds",
  "Decisions and action items, organized",
  "A searchable memory for every meeting",
];

export function SignUpView() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [socialLoading, setSocialLoading] = useState<SocialProvider | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message ?? "We could not create your account.");
        return;
      }

      router.replace("/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function signInWithSocial(provider: SocialProvider) {
    setError("");
    setSocialLoading(provider);

    try {
      const result = await authClient.signIn.social({
        provider,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message ?? `Could not continue with ${provider}.`);
        setSocialLoading(null);
      }
    } catch {
      setError(`Could not continue with ${provider}. Please try again.`);
      setSocialLoading(null);
    }
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#f4f7f5] px-4 py-5 text-zinc-950 sm:px-6 sm:py-8 lg:grid lg:place-items-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-lime-200/40 blur-3xl" />
      </div>

      <section className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/80 bg-white/90 shadow-[0_28px_90px_-32px_rgba(10,45,31,0.35)] backdrop-blur-xl lg:grid-cols-[1.02fr_0.98fr]">
        <aside className="relative hidden min-h-170 overflow-hidden bg-[#073c2b] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(52,211,153,.34),transparent_31%),radial-gradient(circle_at_90%_88%,rgba(163,230,53,.2),transparent_35%)]" />
          <Link className="relative flex w-fit items-center gap-3" href="/">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <Sparkles className="h-5 w-5 text-emerald-300" />
            </span>
            <span>
              <span className="block text-lg font-bold tracking-tight">Meet.AI</span>
              <span className="block text-xs text-emerald-100/60">Meetings, made intelligent</span>
            </span>
          </Link>

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Start smarter meetings</p>
            <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.1] tracking-tight">
              Your conversations.
              <br />
              Clear next steps.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-emerald-50/65">
              Create your workspace and let Meet.AI turn every conversation into organized, searchable knowledge.
            </p>
            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div className="flex items-center gap-3 text-sm text-emerald-50/85" key={benefit}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-300/15 text-emerald-300 ring-1 ring-emerald-300/20">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>
          <p className="relative text-xs text-emerald-100/45">Free to start · Set up in less than a minute</p>
        </aside>

        <div className="flex min-h-[calc(100dvh-2.5rem)] flex-col justify-center px-5 py-7 sm:min-h-162.5 sm:px-12 sm:py-10 lg:min-h-170 lg:px-16">
          <Link className="mb-8 flex items-center gap-2 lg:hidden" href="/">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-950 text-emerald-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-bold">Meet.AI</span>
          </Link>

          <div className="mb-7 grid grid-cols-2 rounded-xl bg-zinc-100 p-1">
            <Link className="grid h-10 place-items-center rounded-lg text-sm font-semibold text-zinc-500 hover:text-zinc-800" href="/sign-in">Sign in</Link>
            <Link className="grid h-10 place-items-center rounded-lg bg-white text-sm font-semibold text-zinc-950 shadow-sm" href="/sign-up">Sign up</Link>
          </div>

          <div className="mb-7">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Create your account</h1>
            <p className="mt-2 text-sm leading-6 text-zinc-500">Start turning conversations into clear action.</p>
          </div>

          <form autoComplete="off" className="space-y-4" onSubmit={onSubmit}>
            <label className="block text-sm font-medium text-zinc-700">
              Full name
              <span className="relative mt-2 block">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input autoComplete="off" className="h-12 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" name="meet-ai-sign-up-name" onChange={(event) => setName(event.target.value)} placeholder="Enter your full name" required value={name} />
              </span>
            </label>

            <label className="block text-sm font-medium text-zinc-700">
              Email address
              <span className="relative mt-2 block">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input autoComplete="off" className="h-12 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" name="meet-ai-sign-up-email" onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" required type="email" value={email} />
              </span>
            </label>

            <label className="block text-sm font-medium text-zinc-700">
              Password
              <span className="relative mt-2 block">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input autoComplete="new-password" className="h-12 w-full rounded-xl border border-zinc-200 bg-white px-10 text-sm outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" minLength={8} name="meet-ai-sign-up-password" onChange={(event) => setPassword(event.target.value)} placeholder="Create a password (at least 8 characters)" required type={showPassword ? "text" : "password"} value={password} />
                <button aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-zinc-100" onClick={() => setShowPassword((current) => !current)} type="button">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

            <button className="group flex h-12 w-full items-center justify-center rounded-xl bg-zinc-950 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition hover:bg-emerald-700 disabled:opacity-60" disabled={isSubmitting} type="submit">
              {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Please wait...</> : <>Create free account<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
            </button>
          </form>

          <div className="relative my-5 text-center text-xs text-zinc-400">
            <div className="absolute inset-x-0 top-1/2 border-t border-zinc-200" />
            <span className="relative bg-white px-3">Or continue with</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(["google", "github"] as const).map((provider) => (
              <button className="flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white text-sm font-semibold hover:bg-zinc-50 disabled:opacity-60" disabled={socialLoading !== null} key={provider} onClick={() => signInWithSocial(provider)} type="button">
                {socialLoading === provider ? <Loader2 className="h-4 w-4 animate-spin" /> : <Image alt="" aria-hidden="true" height={18} src={`/${provider}.svg`} width={18} />}
                {provider === "google" ? "Google" : "GitHub"}
              </button>
            ))}
          </div>

          <p className="mt-7 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link className="font-semibold text-emerald-700 underline decoration-emerald-300 decoration-2 underline-offset-4" href="/sign-in">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
