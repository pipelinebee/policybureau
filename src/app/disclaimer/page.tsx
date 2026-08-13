import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "The Policy Bureau disclaimer.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <ComingSoon
      title="A standalone disclaimer page is coming in a later stage"
      description="Every item already carries a demonstration-data notice and a not-legal-advice note. A consolidated disclaimer page will be built in a future stage."
    />
  );
}
