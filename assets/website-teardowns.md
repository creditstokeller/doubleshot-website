# Website UI Teardowns — Design Inspiration for Doubleshot Media

Reference sites analyzed: Blackbird Cafe, Stumptown Coffee, Blue Bottle Coffee.

**Method:** structure, copy, and layout below come from a static fetch of each page (content + DOM, not live rendering). Animations and interactions come from a second pass using Claude in Chrome, which actually loaded each site, scrolled, hovered, and clicked through it live — so those details are directly observed, not guessed.

---

## 1. Blackbird Cafe — myblackbirdcafe.com

**What it is:** A local cafe site built on GoDaddy Website Builder (Starfield Technologies template engine). Useful as a "what not to do" reference more than inspiration — it's a stock template with the brand's logo dropped in.

### Structure (top to bottom)
1. Top utility bar — cart icon, account sign-in/create account
2. Logo header — "Blackbird Cafe®" wordmark, centered/left nav
3. Primary nav — Home, Catering, Menu, Rewards, Shop, Contact, More
4. Hero-adjacent info bar — hours ("OPEN EVERYDAY 7AM–2:30PM") and a prominent "Order Here" button linking out to Toast (third-party ordering platform, not native to the site)
5. Featured Products block
6. "Play As You Wait" — an embedded promotional game (external link to a Vercel-hosted game) with a no-purchase-necessary sweepstakes hook
7. Secondary CTA row — Buy a Giftcard, More Info, Need Help/Create Ticket (routes to a Monday.com form)
8. Footer — social links (Facebook, Instagram, X), copyright, GoDaddy "powered by" badge, legal links
9. Cookie consent banner (bottom-of-page overlay)

### Nav pattern
Standard flat top nav with a collapsed "More" menu. Confirmed via live browsing: no mobile hamburger toggle appeared at desktop viewport, so the responsive behavior wasn't directly observed.

### Notable components
- **Ordering is fully outsourced** to Toast for both online ordering and gift cards — the site itself doesn't handle transactions
- **Gamified engagement** — the "Play As You Wait" game is a genuinely distinctive touch, not something you see on most small-business food sites
- **Support routed through Monday.com forms** rather than a contact form on-site

### Animations & interactions
- **Navigation:** Nav is fixed and starts transparent over the hero image. On scroll, the background fades to a dark semi-transparent fill (matches the site's own dark theme color) over about 300ms, and the logo simultaneously shrinks from roughly 120px down to 50px over half a second. This "scroll-to-shrink" header is the single most polished piece of motion on the site.
- **Nav link hover:** The hovered link snaps to white instantly, other links dim to about 50% opacity. No transition, no underline.
- **Hero:** Static full-bleed image, no carousel, no entrance animation — everything is visible immediately on load.
- **Scroll:** No animation library present at all (confirmed in code — no AOS, no WOW.js). Every section, including the product grid and photo gallery, appears instantly with no fade-in or stagger. No parallax.
- **Product cards:** An "Add to Cart"-style overlay button fades in over the image on hover (0.2s ease-in). No lift, shadow, zoom, or image swap.
- **Cart:** Clicking the cart icon is a full page navigation to the shop/cart URL, not a drawer or modal — a brief loading spinner appears mid-navigation.
- **"More" dropdown:** Opens instantly with no transition, revealing Shop and Contact links.
- **Buttons:** The hero "Order Here" pill flips from white to dark on hover, fast (under 200ms). Footer CTA pills shift background subtly on hover. The "Play Here" text link has a notably slower hover fade (~1s).
- **Overall character:** Minimal motion site-wide. The scroll-to-shrink header is the one deliberate touch; everything else is either a snap-instant color change or nothing at all.

### Worth stealing for Doubleshot
- The info-architecture list is a decent minimum-viable skeleton for local business clients (like your automotive client): hours/availability up top, clear single ordering/booking CTA, catering or add-on services as their own nav item, socials in the footer.
- The scroll-to-shrink header (transparent-over-hero, then fades in and compacts on scroll) is a clean, low-lift piece of polish worth borrowing even though the rest of the site is generic.
- The gamification idea (light, low-lift engagement while someone waits) could translate to a content idea for a client, not necessarily your own site.
- Otherwise, this is the site to actively avoid resembling — it's the exact "looks like a template" feeling you're trying to steer clients away from.

---

## 2. Stumptown Coffee — stumptowncoffee.com

**Caveat:** the structure/copy fetch returned what appears to be cached seasonal content (a 2024 holiday promo), so that part of the picture is partial. The animation pass below is current and live, so it's accurate regardless.

### Structure (top to bottom, based on what was retrieved)
1. Full-bleed promotional hero — "IT'S GO TIME FOR GIFTS" headline, seasonal offer copy, tiered discount messaging (10% off $50+ / 15% off $75+), single CTA ("Shop Holiday")
2. Editorial gift-guide block — "The Stumptown 2024 Holiday Gift Guide," framed as curated/editorial rather than a plain category link
3. Two-column promo split — Subscribe & Save vs. a limited-edition Holiday Bundle, each with its own CTA
4. Single-origin coffee spotlight — a named coffee (Guatemala El Injerto Pacamara) with story-driven copy (competition pedigree, tasting notes) and a direct "Get Pacamara" CTA

### Copy pattern
Notably editorial and personality-driven — casual, almost playful copy even in a straightforward promo. Single-origin coffee gets treated like a feature story (provenance, awards, flavor notes) rather than a plain SKU listing.

### Animations & interactions
- **Navigation:** Nav and the promo ticker bar above it are both fixed and stay pinned together — no shrink, no color change on scroll. The visible nav at this viewport was hamburger-only (no persistent desktop links); hovering the hamburger gives a subtle line-angle shift but no color change.
- **Hero:** No carousel — a single static full-bleed image, apparently served by a personalization platform (two image variants exist in the code, one shown per session). No entrance animation on load.
- **Scroll:** No animation library detected (no AOS, GSAP, ScrollReveal, or IntersectionObserver-driven effects). Editorial sections and the product grid all appear instantly as you scroll to them. No parallax.
- **Product cards:** Image scales to 1.05x on hover (0.2s ease-in-out) with a subtle background color shift and a Pinterest "Save" badge appearing top-left. No overlay text, no shadow lift, no image swap. No load/stagger animation.
- **Cart:** Slides in as a right-side drawer (translateX, 0.6s ease-in-out), roughly 550px wide, overlapping the page rather than pushing it. Shows a shipping progress bar, empty state, and checkout CTAs.
- **Mobile menu:** Full-viewport overlay drops in below the nav and promo bar, transitioning quickly (fades/snaps rather than slides). The hamburger icon cross-dissolves into an X. Menu items are large, uppercase, each paired with an illustrated brand icon (coffee bean, sunburst, horseshoe, French press).
- **Buttons:** Primary buttons (e.g. "Add to Cart") dim to 85% opacity on hover — fast and subtle, no color or scale change. Secondary outline buttons ("Pair Up →", "Take the Quiz →") and the hero CTA use an invert-fill hover: outline/transparent flips to a solid dark fill with cream text, on a smooth 0.3s cubic-bezier ease.
- **Other notable:** The promo ticker is a continuously auto-scrolling marquee with a pause/play control. A "Get 10% off" popup appears as a sticky, dismissible pill in the lower-left after a short delay. Product cards include an inline quantity stepper and a one-time/subscribe toggle directly in the grid, so no product-detail visit is needed to subscribe. The "Best Sellers" row is an arrow-controlled carousel with no hover animation on the arrows themselves.

### Worth stealing for Doubleshot
- The single-origin coffee treatment (story + provenance + tasting notes + one clear CTA) is a good model for how you could present a "featured client" or case study module — story first, credentials/results second, one CTA.
- Voice: casual, a little playful, doesn't take itself too seriously. That's close to the tone you've already set for Doubleshot ("no em dashes, no corporate jargon") — worth noting as a proof point that a coffee/creative brand can sound human and still feel premium.
- The invert-fill button hover (outline flips to solid fill on a smooth ease) is an easy, distinctive-feeling interaction that's cheap to build and reads as more considered than a flat color swap.
- The in-grid quantity/subscribe controls are a nice friction-reducer if you ever sell anything directly off the site (merch, prints, session add-ons) — worth remembering even if it's not immediately relevant.

---

## 3. Blue Bottle Coffee — bluebottlecoffee.com

This one came through with the most detail and is the strongest reference of the three for a polished, ecommerce-adjacent content brand.

### Structure (top to bottom)
1. **Promo bar** — thin top strip, single rotating offer ("free gift when you subscribe")
2. **Country selector** — flag icon + dropdown (US/CA/JP/KR), signals this is a global brand
3. **Primary nav** — SHOP, BEST SELLERS, SUBSCRIPTIONS, VISIT US & LEARN, plus cart icon
4. **Hero carousel** — 3 rotating slides, each a full editorial moment:
   - Slide 1: "Exceedingly Rare Vietnam" — limited-release single-origin story, one CTA
   - Slide 2: Gift-with-subscription offer (free travel mug), one CTA
   - Slide 3: Subscribe-to-syrup cross-sell, one CTA
   - Each slide = image + short story headline + 1–2 sentence body + single CTA. No competing CTAs per slide.
5. **"New and Trending" product grid** — dense grid of ~15 products, each card tagged with a status label (New / Best Seller / Back In Stock / Limited Release), price, 2–3 word tasting-note or feature line, and an "Add to Cart" action directly on the card (no click-through required to buy)
6. **Seasonal flavor spotlight** — single feature block (miso caramel line) with lifestyle copy ("fall comfort, reimagined") and a CTA
7. **Shop by Collection** — a row of themed entry points (Signature Blends, At-Home Syrups, Drinkware, Brew Tools), each just a label + one-line value prop, functioning as a visual index into the catalog
8. **"An instant like no other"** — single-product-category feature (Craft Instant), process-driven copy (roasting/freeze-drying method) as the differentiator
9. **Subscription module** — value prop headline ("Your Daily Ritual") plus a bulleted list of concrete subscriber perks (% off, free shipping, early access) — benefits are itemized, not vague
10. **Cafes carousel** — physical location photos (Roseville, Oakbrook Center Chicago, Fashion Show Las Vegas), ties the online brand back to real-world presence
11. **Membership/loyalty CTA** — points-based program, single "Find a Cafe" CTA
12. **Brew guides** — two teaser cards (Pour Over, Craft Instant Recipes) each with "Learn More," positioned as education/content rather than sales
13. **Footer** — organized into clear columns (Company, Learn, More), newsletter signup with an incentive (free shipping on first order), social icons, legal/privacy links

### Copy pattern
Every module follows a consistent shape: lowercase, lifestyle-driven headline, one short sentence of story or benefit, single clear CTA. Nothing is over-explained. Product copy consistently pairs a flavor/tasting note with the roast type or process, which reads as expertise without being technical.

### Animations & interactions
- **Navigation:** Sticky, pinned to the top on scroll. The promo ticker bar above it scrolls away with the page (it's not fixed), leaving a clean, compact white nav (hamburger, logo, search/account/cart icons). No shrink, no color or opacity change — a flat sticky, no drama.
- **Nav hover:** Inside the hamburger overlay menu, links get an instant bottom underline on hover — no animated draw, no color change, no scale.
- **Hero:** A 3-slide carousel with a numeric 01/02/03 counter and left/right arrows, autoplaying slowly (roughly 6–8 seconds per slide). Transition is a true crossfade — both images overlap at around 50% opacity mid-transition, taking about 1–1.5 seconds, smooth and eased. The copy beneath the image crossfades in sync with the image. No entrance animation on initial page load — the first slide is visible immediately.
- **Scroll:** No scroll-triggered animation on the "New and Trending" grid or the miso caramel editorial split — everything renders fully on arrival, no fade-in or stagger. No parallax.
- **Product cards:** On hover, a full-width black "Add to Cart" bar slides up from the bottom of the card (about 200ms, smooth), and a Pinterest "Save" button appears in the top-left corner. Some cards also show a small right-arrow icon in the lower-right of the image. No zoom, shadow lift, or scale change on the card or image itself — the entire effect is the CTA bar sliding in. No load/stagger animation on the grid.
- **Cart:** Opens as a right-side slide-in drawer (roughly 250–300ms, eased) with a dark semi-transparent scrim over the rest of the page. Shows an empty-state message, a close button, and "we think you may like" recommendations — a proper drawer, not a modal or dropdown.
- **Menu (hamburger):** Opens a full-screen white overlay with a fast fade-in (about 150ms). Nav items are stacked in large uppercase type on the left with featured product imagery alongside. The hamburger icon instantly swaps to an X (an icon swap, not an animated morph).
- **Buttons:** Primary CTAs are full-width black rectangles with white text; on hover they shift to a slightly lighter charcoal — a subtle, almost imperceptible fill change, no scale or icon movement. Secondary outline buttons invert or darken similarly. No bounce or scale transforms anywhere.
- **Other notable:** The promo bar rotates through several messages automatically on a roughly 4–5 second cadence, with a vertical slide or fade transition. A static vertical "SHOP COFFEE" label sits pinned to the right edge of the viewport in the miso caramel section — purely decorative, not interactive. The cart icon briefly shows a focus-ring highlight after being clicked and closed.

### Design read
The animation pass confirms the "quiet, confident" read from the content structure alone: nothing on the site raises its voice. Every hover state is a small, controlled shift (opacity, a slow color fade, a slide-up bar) rather than a bounce, scale, or flashy reveal. The one genuinely showcased motion is the hero crossfade, and even that's slow and unhurried. Restraint is the actual design language here, not just an assumption about the brand.

### Worth stealing for Doubleshot
- **The hero carousel formula** (image + short story + one CTA, repeated 3x, slow crossfade transition) is directly portable to a homepage: swap "Exceedingly Rare Vietnam" for "latest event coverage drop" or "featured client transformation."
- **Status tags on cards** — if you build out a portfolio/work grid, tagging pieces (New, Client Favorite, Live Music, Brand Campaign) gives visitors a fast way to scan without you writing unique intros for every piece.
- **The card hover pattern** (CTA bar slides up from the bottom, image itself stays still) is a clean, low-noise way to add interactivity to a portfolio grid without every thumbnail zooming or jumping around.
- **Itemized subscriber-perk list** is a strong model for how to present your own service tiers on the site — concrete bullets (not vague promises) under each package, mirroring how you already price things.
- **Brew guides as separate "learn" content** — a low-key blueprint for a "how we work" or "what to expect" section that's educational rather than salesy, which fits your "confident but not salesy" tone goal.
- **Restraint as a design choice** — nearly every hover state here is subtle by design. For a video/content shop site, that's a useful counterweight to the temptation to make everything flashy; the actual footage and reels should be the loud part, not the UI chrome around them.

---

## Cross-site takeaways for the Doubleshot site

- **Blackbird** = the IA checklist for a local-business-flavored page (hours/availability, single CTA, socials, support channel), plus one good idea (scroll-to-shrink header), but skip the templated execution entirely.
- **Stumptown** = the tone model — casual, story-first, willing to have personality in the copy — plus the invert-fill button hover as an easy, distinctive interaction.
- **Blue Bottle** = the structural and motion discipline model — one clear CTA per module, tags for fast scanning, benefits itemized not implied, and every animation kept quiet and controlled rather than showy.
- **Across all three:** none of these sites lean on scroll-triggered fade-ins, parallax, or heavy entrance animation. The polish comes from a small number of well-executed hover/interaction states (sticky nav, card hover, drawer transitions) rather than motion-heavy scroll effects. That's a useful, low-effort target for your own build: a handful of clean interactions done well beats a page full of scroll animations.

If you want, I can turn the Blue Bottle hero-carousel pattern and the itemized-perks module into an actual wireframe/mockup for your homepage next.
