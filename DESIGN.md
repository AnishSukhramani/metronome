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

- **Buttons:** two kinds, one light from the top left. Both live in `app/globals.css`.
  - **Main action:** `.raised`. Solid canvas green (cream on the green bands, `.raised-cream .raised-on-green`), standing up from the surface.
  - **Everything else:** `.soft`. No fill and no outline. It is pressed into whatever it sits on and drawn only with light and shade. Add `.soft-green` on the green bands.
  - Add `.raised-small` or `.soft-small` for buttons under 52px. Never put two raised buttons side by side.
- **Radii:** buttons and chips 999px; cards 28px; product windows 18px; painted panels 24px on desktop, 18px on mobile.
- **Window shadow:** a 0.5px dark hairline, then `0 2px 8px` at 18% and `0 36px 72px -24px` at 60%, all in rgb(16, 21, 13).
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 72, 96, 128.
- **Section padding:** 72px mobile, 128px desktop.
- **Gutters:** 20px mobile, 32px tablet, 48px desktop.
- **Widths:** content max 1200px, text max 640px.
- **Colour scheme:** light only (`color-scheme: light`).

## 3. Type

Two voices only. EB Garamond says the big things; SF Pro says everything else. No italics, no all caps.

- **Wordmark:** the exact blackletter "Metronome" outlines lifted from the card PDF (`design/brand/wordmark.svg`). Use it inline with `fill="currentColor"`. It is for the logo only, never for text.
- **Headlines:** EB Garamond, upright, 400 or 500. Used for H1, H2, H3 and the big figures.
- **Text and UI:** SF Pro through `-apple-system`, so iPhones and Macs use the real thing. Apple does not allow SF Pro to be hosted on a website, so Android and Windows get Inter, its closest free match.
- **Gujarati:** Hind Vadodara 500, limited to Gujarati letters. English words in the same line stay in the text font. Always use the `.gu` class.
- **Rupee sign:** Garamond's main file has no ₹, so `app/fonts/eb-garamond-rupee.woff2` carries that one character.
- **Signatures:** the exact Amsterdam Four outlines from the card PDF (`design/brand/signature-*.svg`), inline.
- **Loading:** Garamond and Hind Vadodara come from npm; Inter and the ₹ sit in `app/fonts` with their licences. All load through `next/font/local`. They're self-hosted, with no Google request at build time.

Every size is a `--t-*` token in `app/globals.css`. Set type with `font: var(--t-...)`; never write a font size in a component.

| Token | Font | Size, phone to desktop | Weight, line height | Use |
|---|---|---|---|---|
| `--t-h1` | Garamond | 48 to 108px | 400, 0.98 | the hero headline, once |
| `--t-h2` | Garamond | 34 to 64px | 400, 1.05 | section headlines |
| `--t-h3` | Garamond | 24 to 30px | 500, 1.15 | card titles, names |
| `--t-h4` | SF Pro | 20px | 600, 1.25 | a title inside a card, when one is needed |
| `--t-h5` | SF Pro | 17px | 600, 1.3 | the line above a headline, booking titles |
| `--t-h6` | SF Pro | 14px | 600, 1.35 | window titles, names in lists |
| `--t-stat` | Garamond | 56 to 76px | 400, 1 | big figures and step numbers |
| `--t-lead` | SF Pro | 18 to 21px | 400, 1.5 | the paragraph under a headline |
| `--t-body` | SF Pro | 16 to 17px | 400, 1.55 | card text, chat text |
| `--t-small` | SF Pro | 14px | 400, 1.45 | nav links, footer, window text |
| `--t-caption` | SF Pro | 12px | 400, 1.4 | footnotes, times, translations, tags (600) |
| `--t-button` | SF Pro | 16px | 600, 1 | every button |

Headings step down in order and never skip a level.

## 4. The page, top to bottom

Band order: white, white, canvas, white, ivory, canvas, sand, canvas plus footer. Every band is full bleed, with no boxed sections floating on a different page colour, so the page reads as one surface. Only the painted panels are framed, as artworks.

### 4.1 Header (sticky)

- **Size and background:** 56px tall on mobile, 68px on desktop. Solid beige (`--sand`) with no line along the bottom, so it blends into the page.
- **Left:** the wordmark in gold, 22px tall on mobile and 26px on desktop. It links to the top of the page.
- **Desktop centre links:** How it works, What we build, Pricing (only if pricing is shown), Team. Small text (14px) in espresso, with a bronze underline on hover.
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

- **Title bar:** dark glass. The painting behind is blurred and darkened, under a dark green tint. Three Mac buttons (#FF5F57, #FEBC2E, #28C840), "Glow Studio Salon", then on the right a green dot and "Live 00:42". The timer ticks. Every product window uses this bar.
- **Body:** ivory linen (`public/textures/linen.webp`), the same weave as the green canvas.
- **Bubbles:** Metronome's lines sit on the left in canvas green; the caller's sit on the right in sand. Each Gujarati line has a 12px English translation underneath. Events are white pills with a green tick.
  0. Metronome: નમસ્તે, Glow Studio. શું મદદ કરું? (Hello, Glow Studio. How can I help?)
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

**Layout:** a card rail (see 4.11) on white with ivory cards. Each card holds the figure, then an H3 that says what it measures, then one line of detail. The footnote sits on the left of the arrows.

### 4.4 How it works (canvas band, `id="how"`)

**Copy**

- **Accent:** How it works (gold-on-green)
- **H2:** Built around how you already work. (cream)
- **Steps** (numbered, because this really is a sequence):
  1. **We sit with you.** An hour at your shop or clinic. We learn your services, prices, timings and the calls that eat your day.
  2. **We set it up.** Metronome learns your business and takes calls on your number when you're busy or closed. No new phone, no app to learn.
  3. **You stay in control.** Every call, booking and follow-up lands on your dashboard, with a summary on WhatsApp.

**Layout:** a card rail (see 4.11) on canvas green with darker green cards. Each card holds the step number, an H3 in cream and the text in cream-muted.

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

**Layout:** a card rail (see 4.11) on ivory with white cards.

- Each card has an H3, one line of text and a status tag at the bottom: a green "Live" tag, or an outlined "On request" tag.
- The first card, AI receptionist, also carries the small waveform.
- The last card is canvas green and links to WhatsApp.
- No icons and no illustrations.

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

- **Accent:** Who you'll work with
- **H2:** Two people, one call away.
- **Lead:** We're based in Vadodara. We visit, we set it up, and we pick up when you call.

**Layout:** two columns, stacked on mobile.

- The signature SVG in espresso, 56px tall on mobile and 72px on desktop.
- The name as an H3.
- An optional one-line bio.
- The phone number as a `tel:` link and the email as a `mailto:` link.

**People**

- **Anish Sukhramani:** +91 91731 62407, anishsukhramani@gmail.com
- **Shrey Patel:** +91 72038 21061. Leave his email out until he provides it.

### 4.9 Final call to action and footer (canvas band)

**Final call to action**

- Tempo at 120px, centred, ticking.
- **H2:** Let it ring. Metronome's got it. (cream)
- **Buttons:** "Book a free demo" with a cream fill and canvas text, and "Call +91 91731 62407" as a soft button on the green cloth.

**Footer** (same band, below a 1px gold-on-green rule)

- The wordmark in cream at 28px.
- The accent line "Never miss a business call".
- Vadodara, Gujarat.
- Contacts.
- © 2026 Metronome.

### 4.10 Mobile action bar

- **When:** under 768px only. It slides in once the hero buttons leave the viewport and hides while the final call to action is on screen.
- **Look:** white at 92% with a blur and a gold top hairline. Padding is 10px by 16px plus the safe-area inset.
- **Buttons:** two, 48px tall. "WhatsApp" is the canvas primary (flex 1.4); "Call" is a soft button (flex 1).

### 4.11 Card rail

Used by 4.3, 4.4 and 4.6 (`components/CardRail.tsx`). The pattern is Apple's product gallery.

- **Heading:** left-aligned, on the same edge as the first card. The other sections stay centred.
- **Cards:** equal height, 72% of the screen wide on phones (288px at most), 320px on tablets and 372px on desktop. The next card always shows at the edge.
- **Moving:** swipe, trackpad, keyboard or the two round 44px arrows at the bottom right. Cards snap to the left edge. An arrow fades when there is nothing further that way.
- **Desktop:** three cards sit side by side from 1000px up, with no arrows.
- The Team section is not a rail. It stays as two plain cards.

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
- The call window's script: messages arrive at the bottom and push older ones up and out of view at the bar. Dots show before each line. The WhatsApp alert slides in only after the confirmation is sent, then the thread fades and loops.
- The mobile action bar sliding in.

Card rails move only when the visitor moves them. They never play by themselves.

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

- **Server components:** everything except the ones below.
- **Client components:** `CallWindow` (the script), `CardRail` (arrows), `Mascot` (tap and visibility handling) and `MobileBar` (visibility).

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

## Cards: pressed-in dishes

- Every content card (stats, steps, services, founders) uses `.dish` in `app/globals.css`: the soft button's look at card size. The card has no colour of its own; light and shade shape it out of the surface behind.
- Variants: `.dish` on beige (`--sand`), `.dish-green` on the green cloth. Raised is only for main buttons.
- A dish needs a tinted surface. The hero, sample calls, stats, "The phone is where we start" and team sections all sit on solid beige (`--sand`). No linen texture behind sections: Anish does not like it there. This replaces the older card colours described in sections 4.3 to 4.8.
- `CardRail` leaves space above and below the cards so scrolling does not cut off their shadows.

## Phone: the first screen melts into the recording page

- `components/Opening.tsx`, portrait phones only. Both screens stand still; scrolling moves a soft beige mist (`--soft`, 40% of the screen) from the bottom up, and the recording page is already in place behind it. After that the page scrolls normally.
- It never rests halfway: when the finger lifts, it finishes the change, and it lines the recording page up again after a small scroll (up to 20% of the screen).
- Everything on the recording page fits the visible screen, even with the browser's bars showing, from 320 x 568 up.
- A call pauses when the first screen comes back over it. Wider screens and reduced motion get a plain scroll.

## Sample calls section (below the hero)

- One full screen (`100svh`) on solid beige. Phone: business strip above the circle, language and voice below it. From 1000px: business on the left, language and voice on the right, circle in the centre.
- Pressing the circle plays, pauses and continues. While a call plays, a phone hides the choices and the bottom bar and shows the words. A computer keeps the choices, and picking another one starts that call straight away.
- The blob never moves from the centre. It keeps its size when nobody speaks and for the caller, and grows by up to 18% with the agent's voice: 56% of the circle at rest, 66% at its loudest.
- The words sit in a window of fixed size and move up like a chat. The line being spoken is in the middle, halfway between the circle and the hint, and older ones fade out above it. A line longer than the window follows the spoken word, so text can never reach the circle or the hint.
- `components/SampleCalls.tsx` holds the section, `lib/calls.ts` the words. The `recordings` list there says which recordings are ready; each needs an `.mp3` and a `.json` in `public/calls`. A business, language or voice without a recording stays hidden, and shows by itself once its name is in that list.
- `components/VoiceBlob.tsx` plays `public/video/blob.mp4`. The file holds two pictures, one above the other: the colours on top and the see-through mask below. A normal video file will not work in its place.
- It moves only while the section is on screen. With reduced motion, or if the phone refuses to play, `public/video/blob.webp` shows instead.
- `sampleCalls: false` in `lib/site.ts` hides the whole section.
