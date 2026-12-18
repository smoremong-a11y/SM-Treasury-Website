# S.M. Treasury Advisory Services — website

Marketing website for **S.M. Treasury Advisory Services**, an independent treasury and
financial risk advisory practice serving local firms that have no in-house treasury
function and rely on their commercial banks for financial guidance.

## Purpose of the site

Present the practice credibly to a board-level audience: explain the "treasury gap" that
the firm addresses, set out the six service areas, describe how an engagement runs, and
convert interest into an enquiry.

Reference points used for positioning and content:
- The Phakalane Estates treasury advisory proposal and the lead consultant's
  clarification letter (quoted and paraphrased on the home and about pages).
- Comparable treasury advisory practice websites (services / approach / governance
  structure), rewritten for the local market rather than copied.

## Pages

| Path | Purpose |
|---|---|
| `index.html` | Home. Hero, board questions panel, four-risk strip, the treasury gap, six services, approach summary, client types, CTA. |
| `services.html` | The six service areas in depth, each with a deliverables table. Anchor IDs: `#framework`, `#liquidity`, `#risk`, `#banking`, `#investment`, `#governance`. |
| `approach.html` | Guiding principles, the four engagement phases with deliverables, engagement models, and a six-question FAQ accordion (`#faq`). |
| `about.html` | Why the practice exists, lead consultant Solomon Moremong, four commitments, local market context. |
| `contact.html` | Enquiry form (writes to the `enquiries` table) plus contact details and a "what happens next" panel. |

Shared assets: `css/style.css` (all styling), `js/main.js` (navigation, sticky header,
scroll reveal, FAQ accordion, form submission), `images/sm-treasury-logo.jpg` (the
supplied logo).

## Design notes

- Palette is derived from the supplied logo: deep ink slate `#1d212a` / `#262b36`, warm
  off-white grounds, and a restrained brass accent `#9c7c41`.
- Typography: **Marcellus** (Trajan-style serif, matching the logo wordmark) for headings,
  **Inter** for body text. Both loaded from Google Fonts.
- The header and footer brand marks are **cropped from the original logo file**, not
  redrawn. CSS crops the bull out of the artwork using the measured bounding box
  (278,131 → 731,355 in the 1024×576 source). On the dark footer the mark is inverted and
  screen-blended so the pale ground in the JPG drops out.
- Fully responsive: desktop, tablet (≤1024px), mobile nav (≤900px), single column
  (≤760px) and small phone (≤480px). Verified with Playwright at 1280px and 390px.
- Respects `prefers-reduced-motion`; scroll reveal is IntersectionObserver-based and the
  content is visible without JS.

## Data storage

One table, defined in `.tables/schema.json`:

**`enquiries`** — submissions from `contact.html`.

| Field | Type | Notes |
|---|---|---|
| `id` | text | record id |
| `full_name` | text | required |
| `organisation` | text | required |
| `email` | text | required |
| `phone` | text | optional |
| `role` | text | select |
| `service_interest` | text | required, select |
| `message` | rich_text | required |
| `status` | text | `new` / `contacted` / `proposal_sent` / `closed` |

The form posts JSON to the relative URL `tables/enquiries` from `js/main.js`, checks
`response.ok`, and only then clears the form. A hidden honeypot field (`website`) silently
absorbs basic bots. On failure the visitor is shown the direct email address instead of a
false success. No credentials, tokens or binary data are stored anywhere in the site.

Note: rows written in the editor/preview are held in the preview store; the live hosted
site uses a separate Cloudflare D1 database. To populate the live database from preview
rows, use the platform preview-to-live sync (HostedDbSyncFromPreview) rather than
re-entering rows by hand.

## Contact details (confirmed by client)

- **General enquiries:** `Office@smtreasuryadvisory.com` — in the enquiry form's error
  fallback, footer, and contact page.
- **Lead consultant:** Solomon Moremong, Lead Consultant, SM Treasury Advisory Services
  - `Solomon@smtreasuryadvisory.com`
  - `+267 72816250`
- **Website domain:** `smtreasuryadvisory.com`
- **Office:** Gaborone, Botswana

## Content still to confirm

- Business hours (currently stated as Mon–Fri 08:00–17:00 CAT).
- The response commitment ("within two business days").
- Solomon Moremong's credentials are described only as given in the source documents
  ("treasury professional", lead consultant). No qualifications, years of experience,
  client names or fee figures have been invented — add them once confirmed.

## Known gaps / recommended next steps

1. Confirm business hours and the response-time commitment above.
2. Add confirmed credentials and, if the client approves, 1–2 anonymised case examples
   (the reference proposal material would support a "project finance treasury framework"
   example).
3. Consider a downloadable one-page capability statement (PDF) once approved — it should
   be uploaded as a binary asset, not embedded.
4. No analytics are installed. Add a privacy notice before adding any.
5. There is no admin view for enquiries; they are read from the table data. If the client
   wants in-browser triage, build it behind Hosted Access Rules rather than client-side
   authorisation.

## Publishing

The site is static and needs no build step. It is not yet deployed — a Hosted Deploy must
be explicitly requested and approved before anything is live.

### Domain and SEO

Canonical production domain: **`smtreasuryadvisory.com`**.

- Every page carries a `<link rel="canonical">` pointing at its absolute URL on that domain,
  plus Open Graph and Twitter card tags for link previews (image:
  `https://smtreasuryadvisory.com/images/sm-treasury-logo.jpg`).
- `sitemap.xml` lists all five pages; `robots.txt` allows crawling, points at the sitemap,
  and disallows `/tables/` so enquiry API endpoints are not indexed.
- When the domain is connected, serve the site at the bare domain and redirect
  `www` to it (or the reverse) so only one canonical host is indexed.
- These canonical URLs only become correct once the domain is actually attached; until
  then they describe the intended production address.
