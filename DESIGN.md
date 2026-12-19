# Metronome landing page: design spec

Next.js (App Router, TypeScript, CSS Modules). Mobile first: most visitors open it on a phone after scanning the QR code on the visiting card.

## 1. Idea

Old-world craft, new-world intelligence. The page is a white gallery with painted canvases on its walls. Our product windows float on those paintings, the way Cursor's app windows sit on a landscape painting. Type is gold-leaf serif, and Tempo, a walnut-and-brass metronome mascot, keeps time.

Each screen has one bold thing: a painted panel. Everything around it stays quiet: white space, thin gold rules and calm serif headlines.

Voice: plain, short, warm and local. Avoid jargon such as "LLM", "agentic" or "workflows". Say what actually happens: answers, books, reminds, sends you the details.

## 2. Tokens (exact values from the card PDF)

| Token | Hex | Use |
|---|---|---|
| paper | #FFFFFF | page |
| ivory | #FAF7F1 | alternate light band |
| sand | #DFCFBD | team band (the card's back) |
| espresso | #584635 | all text on sand, signatures (5.9:1) |
| gold | #A07931 | wordmark, rules, display type 24px and up (4.0:1 on white) |
| gold-ink | #8A6828 | gold text under 24px (5.1:1) |
| canvas | #405034 | green bands (with weave texture), primary buttons |
| canvas-dark | #38482C | texture shadows, pressed states |
| canvas-light | #49593C | texture highlights |
| gold-on-green | #D8B877 | rules and large type on green (4.6:1) |
| cream | #F9D3A4 | text on green (6.2:1) |
| cream-muted | #DDBF93 | secondary text on green (5.0:1) |
| ink | #1F271B | body text on light bands (15:1) |
| muted | #5E6658 | secondary text on light bands (6.0:1) |
| hairline | #ECE3D1 | 1px dividers on white |

- **Radii:** buttons and chips 999px; product windows 14px; painted panels 24px on desktop, 18px on mobile.
- **Window shadow:** `inset 0 1px 0 rgba(255,255,255,.6), 0 2px 6px rgba(31,39,27,.12), 0 24px 60px -20px rgba(31,39,27,.45)`.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 72, 96, 128.
- **Section padding:** 72px mobile, 128px desktop.
- **Gutters:** 20px mobile, 32px tablet, 48px desktop.
- **Widths:** content max 1200px, text max 640px.
- **Colour scheme:** light only (`color-scheme: light`).

## 3. Type

- **Wordmark:** the exact blackletter "Metronome" outlines lifted from the card PDF (`design/brand/wordmark.svg`). Use it inline with `fill="currentColor"`. It is for the logo only, never for text.
- **Display:** EB Garamond, variable, normal and italic. Weight 400 for display sizes, 500 for small headings.
- **Text and UI:** Instrument Sans, variable, weights 400 to 600. Chosen deliberately over Geist or Inter, which read as a Next.js template.
- **Gujarati:** Hind Vadodara 500, Gujarati subset only, for the demo lines. Devanagari falls back to the system font.
- **Signatures:** the exact Amsterdam Four outlines from the card PDF (`design/brand/signature-*.svg`), inline.
- **Licensing:** the card's body font, TT Ramillas, is a paid font, so the site uses EB Garamond and Instrument Sans in its place.
- **Loading:** fonts come from npm (`@fontsource-variable/eb-garamond`, `@fontsource-variable/instrument-sans`, `@fontsource/hind-vadodara`) and load through `next/font/local`. They're self-hosted and preloaded, with no Google request at build time.

| Role | Spec |
|---|---|
| H1 (hero) | EB Garamond 400, `clamp(3rem, 1.9rem + 5.6vw, 6.5rem)`, line height .98, letter spacing -0.025em, gold, centred |
| H2 | EB Garamond 400, `clamp(2.25rem, 1.6rem + 3vw, 4rem)`, line height 1.04, letter spacing -0.02em. Gold on light bands, cream on green, espresso on sand |
| H3 | EB Garamond 500, 1.5rem, line height 1.15 |
| Accent line (brand device) | EB Garamond italic 400, `clamp(1.125rem, 1rem + .4vw, 1.375rem)`, between two 32px 1px rules. It replaces small eyebrow labels; never use all caps anywhere |
| Lead | Instrument Sans 400, `clamp(1.0625rem, 1rem + .3vw, 1.25rem)`, line height 1.55, muted, max 34em |
| Body | Instrument Sans 400, 1rem, line height 1.6 (17px at 1024px and up) |
| UI and small | Instrument Sans 500, .875rem; numbers tabular |
| Stat numbers | EB Garamond 400, `clamp(2.75rem, 2rem + 3vw, 4rem)`, gold |

## 4. The page, top to bottom

Band order: white, white, canvas, white, ivory, canvas, sand, canvas plus footer. Every band is full bleed, with no boxed sections floating on a different page colour, so the page reads as one surface. Only the painted panels are framed, as artworks.

### 4.1 Header (sticky)

- **Size and background:** 56px tall on mobile, 68px on desktop. White at 88% with a 12px blur, and a 1px hairline along the bottom.
- **Left:** the wordmark in gold, 22px tall on mobile and 26px on desktop. It links to the top of the page.
- **Desktop centre links:** How it works, What we build, Pricing (only if pricing is shown), Team. Instrument Sans 14px in ink, with a gold underline on hover.
- **Right:** a primary pill. On desktop it reads "Book a free demo". On mobile it reads "WhatsApp" with an icon and has at least a 44px hit area.
- **No hamburger menu.**

### 4.2 Hero (white)

```
mobile (390)                              desktop (1440)
— AI for local businesses —               — AI for local businesses —
Never miss                                Never miss a beat.
a beat.                                   lead (max 640, centred)
lead (centred)                            [Book a free demo] [See how it works]
[ Book a free demo      ]  full width     ┌──────── painted panel 1200×640 ────────┐
[ See how it works      ]  full width     │  ┌ call window 460 ┐                   │
┌─ painted panel 4:5 ─────────┐           │  │                 │  ┌ Today 300 ┐    │
│ ┌ call window ────────────┐ │           │  └─────────────────┘  └───────────┘    │
│ │ live transcript…        │ │           │ Tempo 150px                            │
│ └─────────────────────────┘ │           └────────────────────────────────────────┘
│ Tempo 72px                  │           facts row, centred
└─────────────────────────────┘
facts (wrap)
```

**Copy**

- **Accent:** AI for local businesses
- **H1:** Never miss a beat.
- **Lead:** Metronome answers every business call in Gujarati, Hindi and English, books the customer in and sends you the details. The phone is just where we start.
- **Primary button:** "Book a free demo". It opens WhatsApp with the message "Hi Metronome, I'd like a free demo for my business."
- **Secondary button:** "Try the live demo", linking to `site.demoUrl` when that is set. Otherwise it reads "See how it works" and jumps to `#how`.
- **Facts:** three chips, each with a small gold line icon:
  - Gujarati, Hindi and English
  - Answers day and night
  - Books appointments for you

**Call window**

The scenario is the salon from voiceAIDemo.

- **Title bar:** three muted dots, then "Glow Studio Salon", then on the right a green dot and "Live call 00:42". The timer ticks.
- **Bubbles:** Metronome's lines sit on the left on white with a gold hairline; the caller's sit on the right on a sand tint. Each Gujarati line has a muted 12px English translation underneath.
  1. Caller: કાલે સાંજે haircut માટે slot છે? (Any haircut slot tomorrow evening?)
  2. Metronome: હા, સાડા પાંચ વાગ્યે free છે. Book કરી દઉં? (Yes, 5:30 is free. Shall I book it?)
  3. Caller: હા, પ્લીઝ. રમેશ પટેલ. (Yes please. Ramesh Patel.)
  4. Event chip: Booked: Haircut, Sat 5:30 pm
  5. Event chip: WhatsApp confirmation sent

**"Today" window**

Desktop only. It's a mock, labelled "Sample day" in small muted text. Rows: Calls answered 24, Booked 9, After hours 6, Missed 0.

### 4.3 The cost of a missed call (white)

**Copy**

- **Accent:** The cost of a missed call
- **H2:** Your phone line is your costliest front desk.
- **Stats:**
  - ₹15–25k: monthly salary of one front-desk caller, before training, leave and turnover.
  - 70–85%: of business calls are routine (prices, timings, bookings).
  - 24×7: answered, with no night shift or overtime to pay for.
- **Footnote** (13px, muted): Indicative India benchmarks, 2026. Your numbers depend on your call volume.

**Layout:** on mobile the stats stack with gold hairlines between them; on desktop they sit in 3 columns separated by vertical gold hairlines.

### 4.4 How it works (canvas band, `id="how"`)

**Copy**

- **Accent:** How it works (gold-on-green)
- **H2:** Built around how you already work. (cream)
- **Steps** (numbered, because this really is a sequence):
  1. **We sit with you.** An hour at your shop or clinic. We learn your services, prices, timings and the calls that eat your day.
  2. **We set it up.** Metronome learns your business and takes calls on your number when you're busy or closed. No new phone, no app to learn.
  3. **You stay in control.** Every call, booking and follow-up lands on your dashboard, with a summary on WhatsApp.

**Styling**

- Step number: EB Garamond italic 48px in gold-on-green.
- Step title: EB Garamond 500, 26px, cream.
- Step text: Instrument Sans in cream-muted.

**Layout**

- **Mobile:** steps run vertically, with a 1px gold-on-green line joining the numbers.
- **Desktop:** 3 columns, with the line running across the top.
- **Tempo:** at 88px, holding a phone, beside step 3.

### 4.5 Every call, on the record (white, `id="demo"`)

**Copy**

- **Accent:** Every call, on the record
- **H2:** See every call. Read every word.
- **Lead:** A summary, the full conversation and the booking for every call, so nothing slips while you're with a customer.

**Painted panel B** (the lake painting) holds the dashboard window. The content mirrors the voiceAIDemo calls dashboard.

- **Desktop:** the window is 820px wide.
  - **Left list:**
    - Ramesh Patel: Haircut, Sat 5:30 pm (Booked)
    - Neha Shah: Facial, Sat 12:30 pm (Booked)
    - Caller: asked about keratin (Call back)
    - Kinjal: Manicure, 11 am (Booked, after hours)
  - **Right detail:**
    - Summary: "Ramesh wanted a haircut tomorrow evening. Booked for 5:30 pm and sent a WhatsApp confirmation."
    - The booking card.
    - 3 transcript lines.
- **Mobile:** a 4:5 panel showing only the detail view in a phone-width window, with a "4 calls today" pill at the top.

### 4.6 What we build (ivory, `id="build"`)

**Copy**

- **Accent:** Voice is the front door
- **H2:** The phone is where we start.
- **Lead:** Once your calls are handled, we look for the next thing costing you time or money, and build AI for that.

**Layout:** an editorial list, not a grid of identical cards.

- Each row has a 28px gold line icon, a title in EB Garamond 500 at 24px, one line of text and a status tag.
- The status tag is Instrument Sans 12px: a green "Live" tag, or an outlined "On request" tag.
- **Mobile:** 1 column with hairlines between rows.
- **Desktop:** 2 columns. The first item spans the full width and carries a small waveform illustration.

**Items**

| Item | Text | Tag |
|---|---|---|
| AI receptionist | Answers, books and reschedules in Gujarati, Hindi and English. | Live |
| Reminders | Appointment, payment and EMI reminders by call or WhatsApp. | On request |
| WhatsApp replies | Prices, timings and directions, answered at any hour. | On request |
| Missed-enquiry callbacks | Calls back every enquiry you couldn't take. | On request |
| Review requests | Asks happy customers for a Google review. | On request |
| Something else | Tell us what slows you down. If AI can fix it, we'll build it. | A "Let's talk" link to WhatsApp |

### 4.7 Pricing (canvas band, `id="pricing"`)

Rendered only when `site.pricing` is set.

**Copy**

- **H2:** Less than a part-time receptionist. (cream)
- **Starter:** ₹3,999 a month for 500 minutes, "About ₹133 a day".
- **Growth:** ₹8,999 a month for 1,500 minutes.
- **Included in both:** Gujarati, Hindi and English; call summaries; dashboard.
- **Footnote:** Plus 18% GST. Setup free for early customers.

**Layout:** the plans sit side by side on desktop and stack on mobile. Each is a transparent panel with a 1px gold-on-green border; no white cards on green.

### 4.8 Team (sand band, `id="team"`)

This band matches the back of the card, so someone who scanned it sees the same sand colour and signatures.

**Copy**

All text on this band is espresso.

- **Accent:** Who you'll work with (italic, with espresso rules)
- **H2:** Two people, one call away.
- **Lead:** We're based in Vadodara. We visit, we set it up, and we pick up when you call.

**Layout:** two columns, stacked on mobile.

- The signature SVG in espresso, 56px tall on mobile and 72px on desktop.
- The name in Instrument Sans 15px, weight 600.
- An optional one-line bio.
- The phone number as a `tel:` link and the email as a `mailto:` link.

**People**

- **Anish Sukhramani:** +91 91731 62407, anishsukhramani@gmail.com
- **Shrey Patel:** +91 72038 21061. Leave his email out until he provides it.

### 4.9 Final call to action and footer (canvas band)

**Final call to action**

- Tempo at 120px, centred, ticking.
- **H2:** Let it ring. Metronome's got it. (cream)
- **Buttons:** "Book a free demo" with a cream fill and canvas text, and "Call +91 91731 62407" as a cream outline.

**Footer** (same band, below a 1px gold-on-green rule)

- The wordmark in cream at 28px.
- The accent line "Never miss a business call".
- Vadodara, Gujarat.
- Contacts.
- © 2026 Metronome.

### 4.10 Mobile action bar

- **When:** under 768px only. It slides in once the hero buttons leave the viewport and hides while the final call to action is on screen.
- **Look:** white at 92% with a blur and a gold top hairline. Padding is 10px by 16px plus the safe-area inset.
- **Buttons:** two, 48px tall. "WhatsApp" is the canvas primary (flex 1.4); "Call" is an outline button (flex 1).

## 5. Tempo, the mascot (original, inline SVG)

- **Object:** a classic pyramid metronome in walnut and brass, with a small face. It's in the spirit of Weave's mascot, not a copy.
- **Canvas:** SVG `viewBox="0 0 160 220"`, `role="img"`, `aria-label="Tempo, the Metronome mascot"`.

**Body**

- **Front face:** a trapezoid with its base from x 20 to 140 at y 196 and its top from x 58 to 102 at y 34. Walnut gradient from #7A5534 at the centre to #5C3D24 at the edges.
- **Side bevel:** a thin right-side face in #4E3420.
- **Finial:** a brass circle, r 6, at the top.
- **Plinth:** a rect from x 14 to 146, y 192 to 204, in #4E3420 with a 4px radius.

**Panel and pendulum**

- **Front panel:** cream enamel (#F5E9D3), inset from y 60 to 170, with 9 short gold tempo ticks up the centre.
- **Pendulum:** a 3px brass rod (#C9A45A to #A07931) from its pivot at (80,176) up to (80,48). A trapezoid weight, 16 × 12, sits at y about 90.

**Face**

- **Eyes:** #1C1A17 ellipses, 6 × 8, at (66,124) and (94,124), clear of the rod. Each has a white highlight dot, r 1.6.
- **Smile:** a 2.2px stroke from (72,138) to (88,138) through (80,144), with round caps.
- **Cheeks:** sand blush, 35% opacity.

**Limbs and shadow**

- **Wire limbs:** 3px #1C1A17 strokes with round caps. Arms start from the sides at y about 150 and legs from the base.
- **Poses:** `stand`, `sit` (legs dangling over an edge) and `wave`.
- **Prop:** `holding="phone"` adds a small black-and-brass handset in the right hand.
- **Shadow:** an ellipse underneath, rx 60, ry 6, rgba(31,39,27,.18), blurred.

**Motion**

- **Pendulum:** swings ±18° around its pivot at 72 bpm, a 1.667s cycle, ease-in-out.
- **Blink:** every 5s, a 120ms scaleY.
- **Tap:** a tap triggers "allegro", double speed for 2s.
- **Off screen:** motion pauses (IntersectionObserver).
- **Reduced motion:** no swing and no blink.

**Sizes:** 150px in the hero on desktop, 72px in the hero on mobile, 88px in How it works and 120px in the final call to action.

## 6. Paintings (original, generated, no stock images)

The look is impressionist oil on canvas: visible directional brushwork, broken colour and canvas weave showing through. The palette is muted and anchored in canvas green and gold. The centre third, where the windows sit, stays calmer.

### A. Morning lake meadow (hero)

- **Sky:** cream #F2E6C9 fading to warm gold #E8D19F at the horizon (42% down), with faint clouds.
- **Distant hills:** #93A493, blended 35% into the sky for depth.
- **Mid hills:** #6F8060 and #7C8A5A.
- **Lake:** a calm band at 60–70% down, reflecting the sky.
- **Meadow:** #405034 deepening to #34442A, with olive #5E6E3D patches and sparse golden flecks #C9A45A.
- **Trees:** dark masses (#2E3B26) at the left and right edges.

### B. Evening lake (dashboard section)

- **Sky:** a lower, softer gold sky.
- **Lake:** a wide mirror from 55% to 80% down.
- **Shore:** a dark green tree line.
- **Foreground:** reeds, painted as vertical strokes.

### Method

**Base**

- **Size:** paint at 2400 × 1500 with numpy.
- **Shapes:** gradients, plus fbm-noise ridgelines and patches.

**Painterly pass**

This follows Hertzmann's 1998 method, drawn with pycairo.

- **Brushes:** brush radii are 28, 14, 7 and 4px.
- **Reference:** for each layer, the reference image is the base blurred at sigma 0.5R.
- **Placement:**
  - The first layer covers everything.
  - In later layers, a cell gets a stroke only where its error is above 18 on a 0–255 scale. The stroke starts at the cell's worst pixel.
- **Stroke shape:**
  - **Path:** strokes curve perpendicular to the Sobel gradient, 3 to 12 steps of R, with a curvature filter of 0.6.
  - **Colour:** each stroke takes the reference colour, jittered by ±4% value, ±3° hue and ±6% saturation.
  - **Drawing:** round caps, 90% alpha, and a shuffled stroke order.

**Finish**

- Multiply the canvas weave from §7 at 10%.
- Add a slight impasto emboss.
- Add an 8% vignette.

**Output**

- **Files:** WebP at quality 78, exported as `meadow-wide` (2400 × 1350), `meadow-tall` (1080 × 1350), `lake-wide` and `lake-tall`.
- **Size:** each file at most 300 KB.
- **Art direction:** the tall versions are used on mobile through `<picture>` with `getImageProps`.

## 7. Canvas weave texture

- **Tile:** a seamless 256 × 256 diagonal 2/2 twill on #405034, with a 4px thread period.
- **Variation:**
  - Each thread varies in brightness by ±3%, wrapping at the tile edge.
  - Fine noise adds ±2%.
  - A 0.6px blur softens the result.
- **Target:** match the card's texture statistics: 5th percentile #38482C, mean #405034, 95th percentile #49593C.
- **Output:** lossless WebP of about 25 KB, used as `background: #405034 url(/textures/canvas.webp) repeat; background-size: 128px` so it renders sharply on retina screens.

## 8. Motion

There are only three moving things:

- Tempo's pendulum.
- The call window's script: bubbles rise 6px and fade in over 300ms, a 700ms typing indicator comes before each Metronome line, and the whole thing loops every 16s.
- The mobile action bar sliding in.

Rules:

- **No scroll effects:** no scroll-triggered fade-ins and no parallax.
- **Off screen:** everything pauses.
- **Reduced motion:** the call window shows its final state and nothing moves.
- **Anchor links:** smooth scrolling for anchors, except under reduced motion.

## 9. Build

**Stack**

- **Framework:** the latest stable Next.js (check with `npm view next version`), React 19, TypeScript and CSS Modules.
- **Libraries:** no Tailwind, no UI library and no animation library.

**Components**

- **Server components:** everything except the three below.
- **Client components:** `CallWindow` (the script), `Mascot` (tap and visibility handling) and `MobileBar` (visibility).

**Config**

`lib/site.ts` is the one place to edit:

- name, tagline and city
- people (name, phone, optional email, optional bio)
- WhatsApp number (`919173162407`) and its prefilled text
- `demoUrl`, empty for now
- `pricing`, which is `null` or the plan data

**Metadata**

- **Title:** "Metronome: AI for local businesses".
- **Description:** a short line saying what Metronome does.
- **Open Graph image:** 1200 × 630, made from a painting crop with the wordmark and "Never miss a business call".
- **Icons:** `icon.svg`, the blackletter M from the wordmark in gold on white, and a 180px `apple-icon`.

**Accessibility**

- **Structure:** a skip link, one H1 and proper landmarks.
- **Demo windows:** marked `aria-hidden`, with a visually hidden summary for screen readers.
- **Interaction:** a 2px gold-ink focus ring with a 3px offset, and hit targets of at least 44px.
- **Small screens:** no horizontal scroll at 320px.

**Targets:** Lighthouse mobile performance at least 90 and accessibility at least 95. The LCP is the hero headline text, not an image.

**Checks**

- Screenshots at 360, 390, 768, 1280 and 1440px wide.
- A pass with reduced motion on.
- Overflow and contrast checks.

**Files**

```
app/            layout.tsx  page.tsx  globals.css  icon.svg  apple-icon.png  opengraph-image.png
components/     Header  Hero  PaintedPanel  CallWindow  DashboardWindow  Mascot  CostFacts
                HowItWorks  Solutions  Pricing  Team  FinalCta  Footer  MobileBar  Wordmark
                Signature  icons   (each .tsx with a .module.css where it has styles)
lib/site.ts
public/paintings/  meadow-wide.webp  meadow-tall.webp  lake-wide.webp  lake-tall.webp
public/textures/   canvas.webp
design/brand/      wordmark.svg  signature-anish.svg  signature-shrey.svg   (source outlines from the card PDF)
```

**Run:** `npm install`, then `npm run dev`. Deploy by importing the repo into Vercel.

## 10. Open questions (each has a default the build uses)

1. **Pricing:** show ₹3,999 and ₹8,999 on the site? Default: hidden (`pricing: null`).
2. **Bios:** add a one-line bio for each of you? Default: none.
3. **Main number:** WhatsApp and the main call button use Anish's number. There's no live demo link yet, so the secondary button reads "See how it works".
4. **Headline:** "Never miss a beat." Default: use it.
