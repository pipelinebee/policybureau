import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The Policy Bureau terms of service.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <ComingSoon
      title="Terms of service are coming in a later stage"
      description="Full terms of service will be published alongside accounts and live data in a future stage."
    />
  );
}
