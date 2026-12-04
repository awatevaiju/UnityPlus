# Pre-launch content & compliance checklist

All copy lives in `src/content/site.ts`. Every value carries a status:
`documented`, `draft` (needs sign-off) or `pending` (not supplied — rendered as
**[Awaiting confirmation]** and excluded from structured data).

> The Discovery Questionnaire was not available as a file during the build. The
> copy used was taken from the project brief, which restates the questionnaire's
> content. Re-check every item below against the questionnaire itself.

## Blocking — must be resolved before launch

| Item | Status | Where it appears | Action |
|---|---|---|---|
| Exact registered company name | draft | Everywhere | Client confirmed the spelling **UnityPlus** (capital P), already used site-wide. Still verify "UnityPlus Networks Limited" against the Companies House record before launch. |
| Company registration number | **pending** | Footer statutory block, JSON-LD | Supply from Companies House. Set `legal.companyNumber`. |
| Registered office address | **pending** | Footer statutory block, JSON-LD | Supply. Set `legal.registeredOffice`. |
| VAT number | **pending** | Hidden until confirmed | Supply only if VAT-registered. Otherwise leave `null`. |
| Contact email addresses (×4) | **pending** | Contact section, footer | General, Press, Legal & data protection, Investor. No addresses were invented. |
| Telephone 0330 117 1213 | draft | Contact section, footer | Supplied as a placeholder. Confirm or remove. |
| Production domain | **pending** | Canonical, OG, sitemap, robots, JSON-LD | Build with `SITE_URL=https://… npm run build`. Falls back to `example.com`. |
| Privacy Policy | **pending** | `/privacy/` | The page currently says the policy is being finalised. Replace with approved text. |
| Terms of Use | **pending** | `/terms/` | As above. |
| Official logo | supplied | Nav, footer, legal pages, favicon, OG image | Supplied as a raster PNG inside an SVG (962×213). Ask for a true vector SVG for sharper rendering. Lockup reads "Unityplus" (lower-case p), but the client confirmed **UnityPlus** — request corrected artwork from the designer. |
| TeraSnow product imagery | **pending** | TeraSnow showcase | Could not be retrieved (terasnow.com unreachable from the build sandbox). Add files to `public/images/terasnow/` and set `terasnow.image`. Until then the stage shows abstract light only and does **not** depict the product. |

## Drafted copy requiring sign-off

Hero, About, Technology (including the drafted intro and four capability
descriptions), TeraSnow, Principles, Vision and Contact are all marked `draft`.

Copy written for this build, beyond what the brief supplied:
- Hero eyebrow: "Independent British technology company"
- Technology intro, plus one sentence per capability. These are deliberately
  non-technical: no architecture, components, protocols or encryption are named.
- Contact intro sentence
- About meta rail: "Works across Hardware · Firmware · Software", "First brand TeraSnow"
- Footer strapline "Privacy, engineered. Developed in Britain." (supplied by client)
- Privacy page sentence: "This website does not use analytics or advertising cookies."
  True of this build. Keep it accurate if tracking is ever added.

## Restrictions honoured

No sales/shipping language, prices, specs, capacities or launch dates. No
patents, certifications, audits or ISO claims. No invented people, offices,
customers or statistics. No "subsidiary/division/group/family of brands"
wording. No investment content. No third-party trademarks. No analytics or
tracking. The trading-name statement appears verbatim in the TeraSnow section
and the footer.
