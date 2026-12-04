import { contact, isConfirmed, legal, nav, PENDING_LABEL, site, telHref } from "@/content/site";
import { Wordmark } from "./primitives";

function Statutory({ label, field }: { label: string; field: { value: string | null; status: string } }) {
  const pending = !isConfirmed(field as never);
  return (
    <div className="border-t border-white/10 py-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
      <dt className="text-label text-grey">{label}</dt>
      <dd className={`mt-1.5 text-[0.98rem] sm:mt-0 ${pending ? "font-mono text-[0.875rem] text-cyan-soft" : "text-white"}`}>
        {pending ? PENDING_LABEL : field.value}
      </dd>
    </div>
  );
}

/** `base` lets sub-pages link back to the home page's sections. */
export default function Footer({ base = "" }: { base?: string }) {
  return (
    <footer
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-navy-900 pt-24 text-white md:pt-32"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer and company information
      </h2>
      <div className="shell">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <a href={`${base}#top`} className="inline-block" aria-label={`${legal.name.value} — home`}>
              <Wordmark className="h-12 md:h-14" />
            </a>
            <p className="mt-6 max-w-[20rem] text-white/70">
              Privacy, engineered. <span className="serif-accent text-[1.15em] text-white">Developed in Britain.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-2 lg:col-start-6">
            <p className="text-label text-grey">Company</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={`${base}${n.href}`} className="u-link text-white/85 hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <p className="text-label text-grey">Brand</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={site.terasnowUrl} rel="noopener" className="u-link text-white/85 hover:text-white">
                  terasnow.com <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
            <p className="text-label mt-10 text-grey">Legal</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href="/privacy/" className="u-link text-white/85 hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms/" className="u-link text-white/85 hover:text-white">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <p className="text-label text-grey">Contact</p>
            <ul className="mt-5 space-y-3 text-white/85">
              {isConfirmed(contact.phone) ? (
                <li>
                  <a href={telHref(contact.phone.value)} className="u-link hover:text-white">
                    {contact.phone.value}
                  </a>
                </li>
              ) : null}
              {contact.categories.map((c) =>
                isConfirmed(c.email) ? (
                  <li key={c.id}>
                    <a href={`mailto:${c.email.value}`} className="u-link hover:text-white">
                      {c.email.value}
                    </a>
                  </li>
                ) : null,
              )}
              <li>
                <a href={`${base}#contact`} className="u-link hover:text-white">
                  All enquiry routes
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Statutory company information — always visible, never animated */}
        <section aria-labelledby="statutory-heading" className="mt-20 rounded-[4px] bg-white/[0.03] p-6 ring-1 ring-white/10 md:mt-28 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 id="statutory-heading" className="text-label text-white">
              Company information
            </h3>
            <p className="text-label text-grey">Statutory disclosure</p>
          </div>
          <dl className="mt-6">
            <Statutory label="Company name" field={legal.name} />
            <Statutory label="Registration" field={legal.jurisdiction} />
            <Statutory label="Company number" field={legal.companyNumber} />
            <Statutory label="Registered office" field={legal.registeredOffice} />
            {/* VAT number is shown only when applicable and confirmed. */}
            {isConfirmed(legal.vatNumber) ? <Statutory label="VAT number" field={legal.vatNumber} /> : null}
          </dl>
          <p className="mt-6 border-t border-white/10 pt-6 text-white">{legal.tradingName}</p>
        </section>
      </div>

      {/* Monumental wordmark, cropped by the page edge */}
      <div aria-hidden="true" className="shell mt-20 select-none md:mt-28">
        <p className="translate-y-[18%] text-[23.5vw] leading-[0.78] font-semibold tracking-[-0.075em] bg-gradient-to-b from-cyan/30 via-cyan/[0.08] to-transparent bg-clip-text text-transparent 2xl:text-[22rem]">
          UnityPlus
        </p>
      </div>

      <div className="relative border-t border-white/10 bg-navy-900">
        <div className="shell flex flex-col gap-3 py-6 text-[0.85rem] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{legal.copyright}</p>
          <a href={`${base}#top`} className="u-link inline-flex items-center gap-2 self-start sm:self-auto">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
