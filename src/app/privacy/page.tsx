import Link from "next/link";
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy of ${legal.name.value}.`,
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      {/* TODO(legal): replace with the approved Privacy Policy before launch. */}
      <p>
        The Privacy Policy for {legal.name.value} is being finalised and will be published on this page.
      </p>
      <p>
        This website does not use analytics or advertising cookies. For questions about data protection in the
        meantime, please use the legal and data protection route on our <Link className="u-link-static u-link text-navy" href="/#contact">contact section</Link>.
      </p>
    </LegalPage>
  );
}
