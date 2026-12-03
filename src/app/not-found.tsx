import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export default function NotFound() {
  return (
    <LegalPage title="Page not found">
      <p>
        The page you were looking for does not exist. <Link className="u-link-static u-link text-navy" href="/">Return to the home page</Link>.
      </p>
    </LegalPage>
  );
}
