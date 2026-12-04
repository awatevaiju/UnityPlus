import Link from "next/link";
import Footer from "./Footer";
import { legal } from "@/content/site";
import { Wordmark } from "./primitives";

/**
 * Shell for legal documents. The documents themselves have not been supplied;
 * this page states that plainly rather than publishing invented legal text.
 */
export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="bg-navy-900 text-white">
        <div className="shell flex h-[var(--nav-h)] items-center justify-between">
          <Link href="/" className="flex items-center" aria-label={`${legal.name.value} — home`}>
            <Wordmark className="h-8 sm:h-9" />
          </Link>
          <Link href="/" className="u-link text-[0.94rem] text-white/85">
            ← Back to home
          </Link>
        </div>
      </header>
      <main id="main" className="on-light bg-off">
        <div className="shell py-24 md:py-36">
          <p className="text-label text-slate">Legal</p>
          <h1 className="text-h2 mt-6">{title}</h1>
          <div className="text-lead mt-12 max-w-[40rem] space-y-6 text-slate">{children}</div>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
