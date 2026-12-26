---
name: ProperTsolutions
description: A warm, architectural editorial system grounded in Hyderabad.
colors:
  orange: "#f26623"
  signature: "#ed6527"
  ink: "#20201e"
  warm: "#f8f5ef"
  white: "#ffffff"
  muted: "#6b6a67"
  line: "#d9d7d1"
  service-charcoal: "#242523"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(64px, 7.4vw, 141px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(48px, 5.5vw, 96px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(32px, 3vw, 54px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 450
    lineHeight: 1.65
  editorial-body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(16px, 1.195vw, 20px)"
    fontWeight: 450
    lineHeight: 1.8
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.155em"
  action:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.3
rounded:
  square: "0px"
  circular: "50%"
spacing:
  gutter: "clamp(26px, 6vw, 114px)"
  space: "clamp(85px, 9vw, 160px)"
  form-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "#403d38"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "15px 24px"
  button-inverse-hover:
    backgroundColor: "{colors.warm}"
  contact-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "12px 19px"
  contact-outline-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  link-text:
    textColor: "{colors.ink}"
    typography: "{typography.action}"
  enquiry-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "12px 14px"
  service-disclosure:
    backgroundColor: "{colors.service-charcoal}"
    textColor: "{colors.warm}"
    padding: "clamp(24px, 2.25vw, 44px) 0"
  signature-t:
    textColor: "{colors.signature}"
---

# Design System: ProperTsolutions

## Overview

**Creative North Star: “The Telangana Property Folio”**

The site feels architectural, grounded and warm. It pairs the proportions and typography of a property folio with a recognisable view of Hyderabad. The Hussain Sagar composition gives the homepage a sense of place, while property, service and article pages carry the identity through type, photographs and ruled layouts.

The orange T stands for Telangana. Its supplied outline links the stationery mark, the brand reveal and the horizontal website lockup. The underlying interface uses simple surfaces and strong reading order so that the brand, imagery and page content can lead.

**Key Characteristics**

- Large, lightly tracked Instrument Serif headlines with restrained italics.
- Warm paper, white, charcoal and orange in clearly defined roles.
- Hairline rules, square corners and generous editorial spacing.
- Controlled depth in the Hussain Sagar artwork, with a static version for reduced motion and fallback.

## Colors

### Primary

- **Telangana Orange** (`orange`) marks active navigation, small rules, byline dots and the sun motif.
- **Signature Orange** (`signature`) is the original logo T color. Keep it distinct from the interface orange.

### Neutral

- **Charcoal Ink** (`ink`) carries headlines, primary actions and dark closing sections. **Service Charcoal** (`service-charcoal`) is the dark homepage services surface.
- **Warm Paper** (`warm`) appears behind the hero, owner introduction and enquiry composer. **White** (`white`) is the default page and field surface.
- **Muted Text** (`muted`) supports labels and secondary details. **Hairline** (`line`) separates rows, sections and field groups.

**The Orange as a Marker Rule.** Use the brighter accent for graphic marks and selection underlines. Use the deeper text colors already defined for active states, including property index links (`#ae410c`) and enquiry intent links (`#993609`).

## Typography

Instrument Serif supplies display and editorial headings in regular and italic, with Georgia as the fallback. Manrope handles navigation, body text, labels and controls. Both fonts are served locally. [Font declarations](src/app/layout.tsx)

| Role | Current use |
| --- | --- |
| Display, headline and title | Regular weight with a tight 1.04 line height. Route-specific treatments retain the same family. The desktop homepage headline uses `clamp(50px, 5.95vw, 111px)` at 1.035 line height. |
| Body and editorial body | Manrope at weight 450. Editorial paragraphs use 1.8 line height. Leads use `clamp(18px, 1.44vw, 24px)` at 1.68. |
| Labels and bylines | Small, tracked uppercase text identifies sections, captions and article metadata. The standard eyebrow starts with a 36px orange rule, reduced to 24px on compact screens. |
| Actions and forms | Action labels use weight 650. Field text uses 16px Manrope at 450 with 1.57 line height. Labels remain visible above their fields. |

## Layout

The shared content wrapper is capped at 1840px. Its fluid gutter and section spacing follow the frontmatter values. At 1079px and below the gutter is 5vw. At 800px and below it becomes `max(22px, 5.5vw)`, and the shared section class uses 70px of padding at each block edge.

- **Editorial spreads.** The shared split pairs two equal columns with an 8% gap. The homepage property index uses 36% for links and 56% for the image. Lead articles pair a larger feature with a list of smaller stories.
- **Responsive composition.** The header changes from links to a Menu control at 1079px. At 960px the hero stacks the headline, lake and supporting copy. Most editorial splits stack at 800px. Contact reduces to one field column at 900px, then puts the enquiry panel below the title at 800px.
- **Images.** Rectangular image crops use `object-fit: cover`. Caption and label styles accompany the illustration where context is needed. The homepage panorama has its own responsive assets and overlaps the heading by design. [Editorial styles](src/app/editorial.css) · [Homepage styles](src/app/home.css) · [Enquiry styles](src/app/enquiries.css)

## Elevation & Depth

Most UI surfaces sit flat. Color bands, rules and image placement create separation. The depth treatment belongs to the illustrated and interactive content.

- **Hero sun.** The CSS disc uses a fading mask and a localized `0 0 42px #f2662318` shadow. The statue and lake sit in front of the HTML headline, with reflections in the lake.
- **Imagery and motion.** Linked editorial images scale to 1.04 over 880ms using `cubic-bezier(0.2, 0.72, 0.25, 1)`. The brand reveal moves the actual T between its word and its header position. The hero has a pause control, and reduced motion uses the static render. [Artwork notes](artwork/README.md) · [Brand reveal](src/components/BrandIntro.tsx)

## Shapes

Use square corners for rectangular actions, image frames, form fields and surface bands. A 1px rule gives menus, indices and grouped fields their structure. The circular geometry is reserved for elements that already use it, such as the orange sun, small metadata dots and the motion control.

## Components

- **Primary and inverse buttons.** A solid rectangle pairs a Manrope label with an outward arrow. The standard minimum height is 56px, reduced to 50px on compact screens. The inverse button uses white on dark bands and moves to Warm Paper on hover. Hover shifts the arrow 2px up and right. The shared focus outline is 2px with a 5px offset, with a lighter outline in dark sections.
- **Text actions and header contact.** Text actions use a thin underline that retreats on hover. The desktop header’s outlined Contact Us button inverts on hover and when current. Text action and header contact minimum height is 44px.
- **Header and enquiry intent navigation.** Quiet text links use a 2px orange underline for the current route or enquiry type. The compact main menu uses stacked serif links and horizontal rules. Enquiry intent links wrap and become a two-column grid at 1110px and below.
- **Property index and story links.** An index row pairs a serif title with an outward arrow and a hairline. The homepage can reveal an illustrative category image on hover or keyboard focus while the link still leads to the category page. Story links combine an image, byline and serif title, with a larger lead story where appropriate.
- **Service disclosure.** The homepage groups service links in native disclosure rows. Each row has a serif heading, a small numeric index and a plus that rotates 45° when open. Warm text and muted rules separate content against Service Charcoal.
- **Enquiry fields.** White square fields have a 1px `#958e83` border and a 52px minimum height. Focus changes the border to Charcoal Ink and adds a 2px `#ad4b1c` outline. Invalid inputs use a `#ac2c15` border. Transaction choices use labelled checkboxes and a warm selected surface. The review state separates draft tools with a hairline and gives copy feedback inline.
- **Brand signature and landmark scene.** The lockup uses the original symbol and wordmark with the official SVG T. The hero combines that orange identity with a layered skyline, the Buddha and water reflections. A location label identifies Hussain Sagar independently of the image. [Shared controls](src/app/globals.css) · [Enquiry styles](src/app/enquiries.css) · [Brand assets](src/components/Brand.tsx) · [Hero artwork](src/components/hero/HeroArt.tsx)

## Do's and Don'ts

### Do:

- **Do** use the supplied wordmark and exact SVG T outline throughout the brand reveal and lockup.
- **Do** use Instrument Serif for editorial hierarchy and Manrope for reading text and controls.
- **Do** carry the shared wrapper, hairlines and square control shapes into related surfaces.
- **Do** keep the Hussain Sagar fallback, reduced-motion behavior and visible keyboard focus wherever those controls apply.
- **Do** identify illustrative property imagery as such when it could be mistaken for a genuine listing.

### Don't:

- **Don't** substitute a typed T or a re-created wordmark for the supplied artwork.
- **Don't** extend the hero sun’s glow to panels, form fields or navigation.
- **Don't** use the bright orange token for small body text.
- **Don't** embed the homepage headline in the artwork. Keep it as readable HTML.
