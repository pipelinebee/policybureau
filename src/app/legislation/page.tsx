import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Legislation",
  description: "Browse all tracked federal legislation.",
  alternates: { canonical: "/legislation" },
};

export default function LegislationIndexPage() {
  return (
    <ComingSoon
      title="The full legislation tracker is coming in a later stage"
      description="Stage 1 previews individual bill pages linked from the homepage. Browsing, filtering, and search across all tracked legislation will be built in a future stage."
    />
  );
}
