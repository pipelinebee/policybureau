import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How The Policy Bureau tracks and summarizes federal activity.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <ComingSoon
      title="A full methodology page is coming in a later stage"
      description="Each item's sources-and-methodology section previews how plain-English summaries are generated. A complete methodology page will be built in a future stage."
    />
  );
}
