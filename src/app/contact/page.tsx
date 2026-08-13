import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact The Policy Bureau.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <ComingSoon
      title="A contact page is coming in a later stage"
      description="A way to reach The Policy Bureau directly will be added in a future stage."
    />
  );
}
