This file is a ready-to-paste prompt for Claude Code. Copy everything below the line into Claude Code and it should be able to build the full site in one pass.

---

Build a static marketing website for Doubleshot Media, a social media and content production company based in the Lakewood/Cleveland, Ohio area (Chicago is a longer-term market goal). The site needs to feel warm, bold, and a little playful, like a real creative person built it, not a templated agency site.

## Tech requirements

- Plain static HTML, CSS, and vanilla JavaScript only. No frameworks, no build step, no npm dependencies.
- File structure:
  - `index.html`
  - `services.html`
  - `portfolio.html`
  - `contact.html`
  - `css/styles.css`
  - `js/main.js`
  - `assets/logo/` (drop in a real logo file here)
  - `assets/images/` (drop in real photos here)
  - `assets/video/` (drop in real video clips here)
- Fully responsive, mobile-first. Test the layout at roughly 375px, 768px, and 1280px+ widths.
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`), proper heading hierarchy, and alt text on every image (even placeholders).
- Keep it lightweight. No animation libraries, no icon font kits beyond a single small SVG icon set if needed. CSS transitions and a small amount of vanilla JS handle everything.

## Visual direction

Mood: bold and playful, cream base with burnt orange and terracotta accents. Think confident and warm, not corporate, not cold. This direction is inspired by Stumptown Coffee's site (invert-fill button hovers, warm palette, editorial confidence) but adapted for a video/content production brand, not a coffee brand, so avoid anything that reads literally coffee-themed.

Suggested palette (set these as CSS custom properties in `:root` so they're easy to adjust):
- `--color-cream`: `#F7EEE1` (primary background)
- `--color-tan`: `#E9D6B8` (secondary section background)
- `--color-terracotta`: `#C4622D` (primary accent, buttons, links)
- `--color-burnt-orange`: `#B0491F` (hover state for accent)
- `--color-espresso`: `#2B1E17` (primary text, dark sections)
- `--color-white`: `#FFFFFF`

Typography: pair a bold, slightly editorial display font for headlines with a clean, simple sans for body text. Pull both from Google Fonts. Good options: a display serif like "Fraunces" or a bold grotesque like "Bricolage Grotesque" for headlines, paired with "Inter" or "Work Sans" for body copy. Headlines should feel confident and a little oversized, not timid.

Avoid: cold blues, generic Bootstrap-default spacing, stock gradient hero backgrounds, anything that looks like a free agency template.

## Pages and content

Write all placeholder copy in this voice: warm, casual, personal, like a real person wrote it. No em dashes. No AI-sounding language, no corporate jargon, no generic marketing-speak ("elevate your brand," "we bring your vision to life," etc). Confident but not salesy, more like a peer talking than a pitch. No filler sections like mission statements or "why choose us" boilerplate. Do not invent specific pricing numbers anywhere on the site.

### index.html (Home)
- No hero image or video section. Open the page instead with a bold, oversized headline and one line of supporting copy on a cream or tan background, letting the typography and color carry the visual weight instead of a photo. Include a single clear CTA button here ("See the work" linking to portfolio, or "Let's talk" linking to contact). No competing CTAs in this opening section.
- Brief services overview: four short blurbs (2-3 sentences each) covering social media management, content creation, event coverage, and social media consulting, each linking to its section on the Services page.
- Portfolio teaser: 3-4 featured project cards linking to the Portfolio page, using the card hover pattern described below.
- Closing CTA band before the footer, pointing to Contact.

### services.html
- Four clear sections, one per service line: social media management, content creation, event coverage, social media consulting.
- Each section gets a short description of what it includes and who it's typically for (small businesses wanting steady monthly cadence, musicians/performers needing fast gig turnaround, or event clients needing one-off coverage). Do not include specific dollar amounts. Where pricing would go, use a line like "packages are built around what you actually need, let's figure it out together" linking to Contact.

### portfolio.html
- A grid of project cards (placeholder images/video thumbnails).
- Each card gets a short tag indicating project type (e.g. "Live Event," "Brand Campaign," "Music Video," "Social Series"), similar to how ecommerce sites tag products as New or Best Seller, just adapted to project types.
- No filtering system needed, keep it a simple scannable grid.

### contact.html
- A simple contact form (name, email, message). Since this is a static site with no backend, build the form UI and note in an HTML comment that it needs to be wired to a form service (like Formspree) or a mailto fallback before going live.
- Direct contact info and social links (Instagram, etc.)
- One short, warm line inviting people to reach out, not a hard sales pitch.

## Specific interactions to build

1. **Sticky nav that reacts to scroll.** At the top of the page, the nav sits transparent over the page background. Once the user scrolls down past the opening headline section, fade the nav background in to a solid espresso or cream background (depending on contrast needs) over about 300ms, smooth easing. Keep the nav pinned (`position: fixed` or `sticky`) throughout.
2. **Portfolio card hover.** On hover, scale the card image slightly (about 1.05x, 0.2s ease) and fade/slide in an overlay showing the project title and its tag. Keep it smooth and subtle, not bouncy.
3. **Button hover (invert-fill).** Primary buttons should be either solid terracotta or terracotta-outlined. On hover, outline buttons fill solid with the terracotta color and solid buttons darken slightly to the burnt-orange shade. Use a smooth transition (around 0.3s, ease or cubic-bezier), not an instant snap.
4. Keep everything else minimal. No scroll-triggered fade-ins, no parallax, no heavy animation libraries. The nav and card/button interactions above are the intentional moments of polish, everything else on the page should just be there, solid and confident, without extra motion.

## Assets

The real logo is already in the project folder at `assets/logo/` before this prompt runs. Use the actual logo file directly in the nav and as the favicon, sized and placed to fit it properly, not a placeholder box.

Photos and video aren't ready yet, so treat all of those as placeholders for now:
- Use descriptive placeholder filenames (e.g. `portfolio-01-placeholder.jpg`, `services-image-placeholder.jpg`) so it's obvious what to swap and where.
- Add an HTML comment near each placeholder noting what real asset should go there.
- Don't hardcode placeholder content in a way that's hard to find and replace later, keep asset references centralized and easy to swap.

## What not to build

- No hero section anywhere on the site. The Home page opens directly with the headline block described above, not a full-bleed image or video banner.
- No mission statement or "why choose us" sections.
- No invented pricing numbers anywhere.
- No login system, no e-commerce, no CMS or backend beyond the noted contact form service hookup.
- No generic stock agency copy, everything should sound like one specific person wrote it.

Deliver the full static site (all four HTML pages, the CSS file, the JS file, and the asset folder structure) so it can be opened and previewed directly in a browser with no build step.
