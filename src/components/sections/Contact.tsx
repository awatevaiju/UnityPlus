import { contact, isConfirmed, PENDING_LABEL, telHref } from "@/content/site";
import { ArrowUpRight, Lines, SectionLabel, d } from "../primitives";

export default function Contact() {
  return (
    <section
      id="contact"
      data-nav-theme="light"
      aria-labelledby="contact-heading"
      className="on-light relative bg-white py-[var(--section-y)]"
    >
      <div className="shell">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <SectionLabel index="06">{contact.label}</SectionLabel>
            <h2 id="contact-heading" data-lines className="text-h2 mt-10">
              <Lines
                lines={[
                  "Let’s start a",
                  <span key="c" className="serif-accent">
                    conversation.
                  </span>,
                ]}
              />
            </h2>
            <p className="text-lead mt-8 max-w-[28rem] text-slate" data-reveal>
              {contact.intro}
            </p>

            {isConfirmed(contact.phone) ? (
              <div className="mt-12" data-reveal style={d(100)}>
                <p className="text-label text-slate">Telephone</p>
                <a
                  href={telHref(contact.phone.value)}
                  className="u-link-static u-link mt-3 inline-block text-[clamp(1.6rem,3vw,2.5rem)] font-medium tracking-[-0.03em]"
                >
                  {contact.phone.value}
                </a>
              </div>
            ) : null}
          </div>

          <ul className="col-span-12 self-end lg:col-span-6" aria-label="Enquiry routes">
            {contact.categories.map((c, i) => {
              const confirmed = isConfirmed(c.email);
              const Row = (
                <>
                  <span aria-hidden="true" data-rule style={d(i * 100)} className="absolute inset-x-0 top-0 h-px bg-navy/15" />
                  <span className="text-label w-8 shrink-0 text-slate">0{i + 1}</span>
                  <span className="flex-1">
                    <span className="block text-[clamp(1.35rem,2vw,1.9rem)] leading-tight font-medium tracking-[-0.025em]">
                      {c.title}
                    </span>
                    <span className="mt-2 block font-mono text-[0.85rem] text-slate">
                      {confirmed ? c.email.value : <>Email: {PENDING_LABEL}</>}
                    </span>
                  </span>
                  {confirmed ? (
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/15 transition-colors duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-cyan">
                      <span className="size-4">
                        <ArrowUpRight />
                      </span>
                    </span>
                  ) : null}
                </>
              );
              return (
                <li key={c.id} className="relative" data-reveal style={d(i * 100)}>
                  {confirmed ? (
                    <a
                      href={`mailto:${c.email.value}`}
                      className="group relative flex items-center gap-6 py-7"
                    >
                      {Row}
                    </a>
                  ) : (
                    <div className="relative flex items-center gap-6 py-7">{Row}</div>
                  )}
                </li>
              );
            })}
            <li aria-hidden="true" className="h-px bg-navy/15" />
          </ul>
        </div>
      </div>
    </section>
  );
}
