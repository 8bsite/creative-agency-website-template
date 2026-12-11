# AGENTS.md: creative agency website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - works: `.works__grid` `.works__plate` `.works__frame`
  - clients: `data-row-loop`
  - method: `.method__track` `.method__frame` `.method__stage`
  - crew: `.crew__grid` `.crew__card`
  If one goes missing, that section stays still.
- Client components: `components/sections/Nav.tsx` (phone menu, solid bar after 24 px of scroll), `components/sections/Works.tsx` (filter buttons, muted cards, status line) and `components/ui/PausableSection.tsx` (hero). The works filter matches each card's `tags` in the `CARDS` array against the `key` of the `FILTERS` array: keep them in sync when you change the categories.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Not what` is 8, `a brand says.` is 13, `What stays` is 10, `in the room.` is 12, `The Amber Hour` is 14, `hello@sillage.example` is 21.
- The wordmark is one span per letter with a `data-glyph` copy for the trail: change the letters in both the hero and the footer and set `--len` to the number of letters.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, cuts through the wordmark), `--color-2` #0b0b0b (text, rules, buttons, dark services section), `--color-3` #676767 (secondary text), `--color-4` #9b9b9b (spare light grey, unused by the demo), `--color-5` #cfcfcf (light rules, plates behind photos), `--color-6` #2f2f2f (rules on the dark section); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove the row.
- Request the full reel (`Works.tsx`): now mailto:hello@ (subject Full reel); owner's target: the showreel URL (Vimeo, YouTube), or keep the email.
- Request the case (`Feature.tsx`): now mailto:hello@ (subject The Amber Hour); owner's target: the case study page or film of that project.
- Book the studio (`Studio.tsx`): now mailto:studio@ (subject Studio booking); owner's target: the booking form or calendar; remove the studio section if there is no space to rent.
- The name Sillage (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (22, Unsplash: hero 1, works 8, feature 1, expertise 1, method 4, studio 1, crew 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Client and project names in works (Ondine Parfums, Night Bloom, Halcyon Eyewear, White Noise, Maison Orrel, Hard Line looks, Atelier Vauque, Volume Studies, Northe Joaillerie, Ten Rings, Lumen & Ash, Gilt, Casa Albar, Copper Line, Kestrel, Hands On), the hero caption "Halcyon, Red Season, campaign film", the featured project "The Amber Hour" for Ondine Parfums and the ten names in clients (also Brunner Genève, Vellum): all invented; publish only clients you may name.
- "Eight stories from the last two seasons" (works note) and "some for one launch, most for years" (clients note).
- Feature credits: "Two shoot days at Studio Sillage", "212 assets for 14 markets", "Edit, colour, 3D and retouch in-house".
- Services and in-house claims: the five disciplines and their tags, including "AI-assisted workflows", "Rooftop daylight" and "Crew catering", "one floor", "our own workshop", "one crew" (manifesto, expertise, method).
- The studio and its specs: "Studio Sillage, Montreuil", "Six hundred square metres", "ten minutes from Paris", a 12 × 8 m cyclorama with 6 m clear height, a 140 m² north-facing rooftop, a workshop, chef-led catering "for crews of up to sixty".
- Team: "Forty-two strategists, producers, editors and retouchers", six named people with roles (Élise Marchetti, Tomasz Wren, Adaeze Okafor, Henri Paz, Noor Haddad, Julien Ferreira) shown with stock portraits, and "We are hiring producers, retouchers and strategists".
- Contacts: Clara Vidal, managing partner and Julien Ferreira, studio manager; "read every Friday"; the emails hello@, studio@, jobs@, press@sillage.example and the phones +33 1 00 00 00 00 / 01 (contact, navigation overlay, works, feature and studio buttons, crew).
- Addresses: "1 rue de l’Exemple, 75003 Paris" (office) and "2 rue de l’Exemple, 93100 Montreuil" (studio) are placeholders.
- Location: Paris and Montreuil in the metadata, the studio heading and "© 2026 Sillage. Paris, Montreuil." (footer).

## Known limits
- Without JavaScript the works filter does nothing (all eight projects stay visible) and the phone Menu button cannot open its overlay; on phones the section links live only in that overlay, and the footer has only social links and Back to top.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout: the wordmark stays whole, the projects sit in their grid without the fanned plates, the method steps form a plain grid instead of the sideways track, and the client names wrap into a still wall instead of looping.
- The scroll motion is written per item in CSS `:nth-of-type` rules for the seven letters of the wordmark, the four manifesto lines and the eight project cards: a ninth card or a fifth line stays still, and a wordmark of another length needs those letter rules changed.
- The stencil slit in the wordmark is drawn in the page colour: while the split wordmark passes over the hero photo the slits show as thin white lines.
- On phones the width-filling email line in contact is set small (about 20 px) so a long address fits.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Sillage left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0b0b0b, `secondary` #676767, `spare` #9b9b9b, `neutral` #cfcfcf, `rule-dark` #2f2f2f. Fonts: `font-mozilla-headline`, `font-instrument-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Studio.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - text links: `.m-link`, `.m-link-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
