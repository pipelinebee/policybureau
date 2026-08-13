import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "The Policy Bureau privacy policy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <ComingSoon
      title="A privacy policy is coming in a later stage"
      description="Stage 1 collects no accounts and no real personal data. A full privacy policy will be published before any live data collection begins."
    />
  );
}
