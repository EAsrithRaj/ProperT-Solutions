# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Buyers and investors comparing homes, commercial spaces, plots, agricultural land or farmhouses across Hyderabad and its surroundings.
- Property owners considering a sale, rental or lease who want to discuss their property privately.
- People seeking help with property assessment, a transaction or improvements to a property.

## Product Purpose

ProperTsolutions helps people in Hyderabad and nearby areas make informed property decisions. The website explains the types of property and services the business covers, offers practical guidance, and gives visitors a way to start the relevant enquiry. A visitor should be able to understand their options and leave with a clear next step.

## Positioning

ProperTsolutions combines local property knowledge with practical guidance and coordination of specialist work. The team helps people define the brief, compare options and identify questions that need specialist input. Independent professionals provide specialist advice within their respective areas. The experience statement refers to senior professionals with more than two decades in real estate.

## Operating Context

- The business already uses Google Forms to receive property submissions and Google Sheets to store and review responses. The owner manages this workflow directly.
- Contact Us is the website's central enquiry destination. Its pathways are General Enquiry, Buy or Invest, Property Services and Sell Property. List Your Property provides owner guidance and opens the Sell Property pathway.
- Website enquiry drafts stay in the current page. When a public respondent form is configured, visitors submit through that separate Google Form. Enquiry responses are private.
- If website listings are introduced, the owner reviews raw submissions privately and selects approved, public-safe records for a separate Website Listings sheet. Public access is read-only and server-side, or uses a deliberately published public-only dataset. A replaceable data provider keeps publishing independent of website components.

## Capabilities and Constraints

- The current static site provides property-type guides, service information, original Insights articles and enquiry drafts. It has no live inventory or Google Sheets connection.
- Raw submissions, approved website listings and customer enquiries are separate datasets. Keep owner contact details, private documents, unreviewed notes, response sheets and credentials out of the public site.
- The first release uses existing Forms and Sheets and a static website. It has no custom database, Supabase, CRM or owner dashboard. Cloudflare Pages Free is acceptable. The release must work without paid services or paid third-party integrations.
- Public contact details, respondent links and the precise Website Listings fields are open. Confirm the exact listing fields against the existing Forms and Sheets before connecting the data.

## Brand Commitments

- Use the name **ProperTsolutions** and the line “Beyond Properties. Towards Possibilities.”
- The orange **T** stands for Telangana. Use the supplied logo artwork and exact T outline in the header and Telangana reveal.
- Hussain Sagar and its standing Buddha anchor the homepage's Hyderabad artwork. The scene is an architectural interpretation. The existing scene is the reference asset for homepage design work.

## Evidence on Hand

- [Property guides](src/content/properties.ts), [service descriptions](src/content/services.ts) and [Insights articles](src/content/insights.ts).
- [Official logo assets](public/brand/) and [artwork provenance and source notes](artwork/README.md).
- [Enquiry implementation and public contact configuration](README.md#connect-contact-details-when-available).
- Architectural imagery is illustrative. Publication rights for inherited images still need review. The site has no available property records, verified client testimonials or published transaction results to draw on.

## Product Principles

- Start with the location and how the visitor plans to use the property.
- Explain the available options, what needs checking and who can help.
- Keep private records private and publish only reviewed property information.
- Make it clear when a visitor is preparing a draft and when they are submitting an enquiry.

## Accessibility & Inclusion

Support keyboard and touch navigation, a skippable brand reveal, and a legible static hero for visitors using reduced motion or browsing without WebGL. The main property content and enquiry paths remain available without interacting with the scene.
