import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Executive orders",
  description: "Browse all tracked executive orders.",
  alternates: { canonical: "/executive-orders" },
};

export default function ExecutiveOrdersIndexPage() {
  return (
    <ComingSoon
      title="The full executive order tracker is coming in a later stage"
      description="Stage 1 previews individual executive order pages linked from the homepage. Browsing, filtering, and search across all tracked orders will be built in a future stage."
    />
  );
}
