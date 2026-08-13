import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Coverage",
  description: "What The Policy Bureau tracks and how completely.",
  alternates: { canonical: "/coverage" },
};

export default function CoveragePage() {
  return (
    <ComingSoon
      title="A coverage page is coming in a later stage"
      description="A page detailing the scope and completeness of tracked legislation, regulations, and executive orders will be built in a future stage."
    />
  );
}
