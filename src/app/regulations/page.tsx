import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Regulations",
  description: "Browse all tracked federal regulations.",
  alternates: { canonical: "/regulations" },
};

export default function RegulationsIndexPage() {
  return (
    <ComingSoon
      title="The full regulation tracker is coming in a later stage"
      description="Stage 1 previews individual regulation pages linked from the homepage. Browsing, filtering, and search across all tracked regulations will be built in a future stage."
    />
  );
}
