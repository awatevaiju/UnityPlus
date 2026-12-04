/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  UnityPlus Networks Limited — site content
 * ─────────────────────────────────────────────────────────────────────────────
 *  All copy lives here, separate from presentation.
 *
 *  Every value carries an approval status so that drafted copy is never
 *  silently treated as approved:
 *
 *    "documented"  – taken from a documented answer in the Discovery Questionnaire
 *    "draft"       – drafted / inferred copy; needs sign-off before launch
 *    "pending"     – fact not yet supplied or confirmed. Rendered as a visible
 *                    "[Awaiting confirmation]" marker and omitted from
 *                    structured data. NEVER replace with a guess.
 *
 *  See CONTENT-STATUS.md for the pre-launch checklist.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Status = "documented" | "draft" | "pending";

export interface Field<T = string> {
  value: T | null;
  status: Status;
  note?: string;
}

export const PENDING_LABEL = "[Awaiting confirmation]";

/** True only when a value exists and is not awaiting confirmation. */
export const isConfirmed = <T,>(f: Field<T>): f is Field<T> & { value: T } =>
  f.value !== null && f.status !== "pending";

/* ── Legal identity ──────────────────────────────────────────────────────── */

export const legal = {
  /**
   * Exact registered name. Client confirmed the spelling "UnityPlus"
   * (capital P); still verify against the Companies House record before launch.
   */
  name: {
    value: "UnityPlus Networks Limited",
    status: "draft",
    note: "Spelling UnityPlus confirmed by client; verify against Companies House.",
  } as Field,
  jurisdiction: {
    value: "Registered in England and Wales",
    status: "documented",
  } as Field,
  companyNumber: { value: null, status: "pending" } as Field,
  registeredOffice: { value: null, status: "pending" } as Field,
  /** Shown only if applicable AND confirmed. Leave null otherwise. */
  vatNumber: { value: null, status: "pending" } as Field,
  incorporated: { value: "2024", status: "documented" } as Field,
  tradingName: "TeraSnow is a trading name of UnityPlus Networks Limited.",
  copyright: "© 2026 UnityPlus Networks Limited. All rights reserved.",
};

/* ── Site / SEO ──────────────────────────────────────────────────────────── */

export const site = {
  /**
   * Production domain is not yet confirmed. Set SITE_URL at build time.
   * The fallback is a reserved example domain so nothing points at a
   * domain we do not control.
   */
  url: (
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://www.example.com")
  ).replace(/\/$/, ""),
  urlConfirmed: Boolean(process.env.SITE_URL),
  title: "UnityPlus Networks Limited — Privacy, engineered in Britain",
  description:
    "UnityPlus Networks Limited is an independent British technology company, registered in England and Wales, designing privacy-focused consumer hardware, firmware and software. Our first brand is TeraSnow.",
  terasnowUrl: "https://terasnow.com/",
};

/* ── Navigation ──────────────────────────────────────────────────────────── */

export const nav = [
  { label: "About", href: "#about" },
  { label: "Technology", href: "#technology" },
  { label: "TeraSnow", href: "#terasnow" },
  { label: "Our Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;

export const ctaExplore = "Explore TeraSnow";

/* ── Sections ────────────────────────────────────────────────────────────── */

export const hero = {
  status: "draft" as Status,
  eyebrow: "Independent British technology company",
  headline: ["Privacy,", "engineered", "in Britain."],
  statement:
    "We design and develop privacy-focused consumer technology, bringing hardware, firmware and software together under one independent British company.",
  secondaryCta: "Contact Us",
};

export const about = {
  status: "draft" as Status,
  label: "About UnityPlus",
  heading: ["Independent thinking.", "Engineered with purpose."],
  paragraphs: [
    "UnityPlus Networks Limited is a British technology company incorporated in 2024. We design and develop consumer hardware for the home — the devices, the firmware that runs them and the applications that go with them.",
    "Our first brand, TeraSnow, brings a novel approach to home storage and networking. The intellectual property behind our work is created, owned and retained in the United Kingdom.",
  ],
  statements: ["Privacy by design", "Engineered in-house", "British-owned IP"],
};

export const technology = {
  status: "draft" as Status,
  label: "Technology & Capabilities",
  heading: "Technology designed around what matters.",
  intro:
    "We work across the whole stack of a consumer device — from the board to the application in your hand — so every layer is designed with the same intent.",
  // Deliberately non-technical: no architecture, components, protocols or
  // encryption mechanisms are disclosed.
  capabilities: [
    {
      id: "embedded",
      title: "Embedded Hardware & Firmware Design",
      short: "Hardware & Firmware",
      body: "Devices and the firmware that runs them, designed together in-house so each decision is made with the whole product in mind.",
    },
    {
      id: "storage",
      title: "Secure Storage Systems",
      short: "Secure Storage",
      body: "Storage designed for the home, with the protection of personal files treated as a first principle rather than an add-on.",
    },
    {
      id: "networking",
      title: "Home Networking",
      short: "Home Networking",
      body: "Networking designed to sit quietly in the home and keep the household’s own devices and data close to hand.",
    },
    {
      id: "ai",
      title: "On-device Artificial Intelligence",
      short: "On-device AI",
      body: "Intelligent features that run on the device itself, so the work happens on hardware the owner controls.",
    },
  ],
};

export const terasnow = {
  status: "draft" as Status,
  label: "Our first brand",
  heading: "Meet TeraSnow.",
  description:
    "TeraSnow is a home storage and networking device that keeps your files, photos and memories on hardware you own.",
  points: [
    "Your files stay on hardware in your home.",
    "Private by design — built so your data stays yours.",
    "Automatic protection, without the maintenance.",
    "Photos organised automatically, processed on your own device.",
  ],
  availability: "Coming soon.",
  /**
   * Official product imagery from terasnow.com should be placed at
   * /public/images/terasnow/ and referenced here. Until supplied, the
   * showcase renders an abstract, non-representational light study —
   * it does NOT depict the product.
   */
  image: null as null | { src: string; alt: string; width: number; height: number },
};

export const principles = {
  status: "draft" as Status,
  label: "Why UnityPlus Networks",
  heading: "Built on principles that matter.",
  items: [
    {
      id: "ip",
      title: "British-owned intellectual property",
      body: "Intellectual property created and retained in the United Kingdom.",
    },
    {
      id: "privacy",
      title: "Privacy by design",
      body: "Privacy is considered an engineering requirement from the beginning.",
    },
    {
      id: "inhouse",
      title: "In-house development",
      body: "Hardware, firmware and software developed in-house.",
    },
    {
      id: "accountable",
      title: "Independent and accountable",
      body: "One clearly identified legal entity with a simple ownership structure.",
    },
  ],
};

export const vision = {
  status: "draft" as Status,
  label: "Vision",
  heading: "Technology that keeps what’s yours, yours.",
  statement:
    "We believe the things that matter most to you shouldn’t have to live on somebody else’s infrastructure.",
};

export const contact = {
  status: "draft" as Status,
  label: "Contact",
  heading: "Let’s start a conversation.",
  intro:
    "Whether you represent a partner, supplier, the press or a verification team, please use the most relevant route below.",
  /**
   * Email addresses have not been supplied. Do not invent them.
   * When confirmed, set `email.value` and `email.status = "documented"`.
   */
  categories: [
    { id: "general", title: "General enquiries", email: { value: null, status: "pending" } as Field },
    { id: "press", title: "Press enquiries", email: { value: null, status: "pending" } as Field },
    { id: "legal", title: "Legal and data protection", email: { value: null, status: "pending" } as Field },
    { id: "investor", title: "Investor enquiries", email: { value: null, status: "pending" } as Field },
  ],
  phone: {
    value: "0330 117 1213",
    status: "draft",
    note: "Supplied as a placeholder — confirm before launch.",
  } as Field,
};

/** Format a UK number into an E.164 tel: link. */
export const telHref = (uk: string) => `tel:+44${uk.replace(/\s/g, "").replace(/^0/, "")}`;
