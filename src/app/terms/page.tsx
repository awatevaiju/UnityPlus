import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the website of ${legal.name.value}.`,
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Use">
      {/* TODO(legal): replace with the approved Terms of Use before launch. */}
      <p>The Terms of Use for this website are being finalised and will be published on this page.</p>
    </LegalPage>
  );
}
