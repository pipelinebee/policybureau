import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at The Policy Bureau.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <ComingSoon
      title="Careers page is coming in a later stage"
      description="Open roles, if any, will be listed here in a future stage."
    />
  );
}
