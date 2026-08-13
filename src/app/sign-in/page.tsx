import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Account sign-in.",
  alternates: { canonical: "/sign-in" },
};

export default function SignInPage() {
  return (
    <ComingSoon
      title="Accounts are coming in a later stage"
      description="Stage 1 is a visual prototype with no accounts. Save and Track updates will become available once accounts are built."
    />
  );
}
