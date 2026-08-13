import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Issues",
  description: "Browse legislation, regulations, and executive orders by issue area.",
  alternates: { canonical: "/issues" },
};

export default function IssuesIndexPage() {
  return (
    <ComingSoon
      title="Browsing by issue area is coming in a later stage"
      description="Trending issues are previewed on the homepage. A dedicated page for exploring every issue area will be built in a future stage."
    />
  );
}
