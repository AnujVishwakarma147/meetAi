import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Authentication",
    template: "%s | Meet.AI",
  },
  description: "Sign in or create your Meet.AI account.",
};

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>;
}
