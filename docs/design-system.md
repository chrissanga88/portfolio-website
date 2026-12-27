# Design system

Source of truth: the Portfolio Website design system in Claude. Tokens live in apps/web/src/styles/tokens.css; use them as CSS variables (for example `var(--terracotta)`), never hard-coded values.

Warm explorer, clean engineer. The site should feel like a well-kept travel journal written by someone who builds reliable systems: warm paper and earth tones, storytelling serif headlines, precise sans body text, and small monospace details that hint at the engineering underneath.

## Principles

- **Content first.** Photos and words carry the page; the UI stays quiet around them.
- **Warm, not cute.** Earthy color and generous space, no decoration for its own sake: no emoji, gradients or illustrations.
- **Precise details.** Monospace labels, consistent spacing steps and exact alignment signal care.
- **Readable everywhere.** Every text color meets WCAG AA in both themes; the site follows the visitor's light or dark setting and offers a toggle.

## Content fundamentals

- Write in the first person, as Chris: "I built", "I led", "I traveled". Address the visitor as "you" only in the invite hero and calls to action.
- Plain, specific and confident: name the tool, the number and the result ("Cut deploy time from 20 minutes to 4 with GitHub Actions"), not adjectives ("passionate", "innovative").
- Sentence case for every heading and button ("Ask about me", not "Ask About Me").
- Buttons say what happens: "Play my pitch", "Download resume", "Book a call".
- Travel captions read place, then year: "Cusco, Peru · 2019".

## Color

- Page background is `surface`; cards, the invite hero panel and the chat window sit on `surface-raised`; code blocks and input wells on `surface-sunken`.
- Set all headings and body text in `ink`; dates, captions and metadata in `ink-muted`.
- `terracotta` is the one action color: primary buttons (with `on-terracotta` text), the pitch play button, the active nav item. Use at most one terracotta button per view.
- `lagoon` is for links, stack and tech tags, and visited countries on the travel map. Links are always underlined, so they never rely on color alone.
- `terracotta` and `lagoon` differ mainly in hue, so never use them to tell two states apart; pair any state with a word or icon.
- Outline cards with a 1px `border` hairline; give inputs and controls a 1px `border-strong` edge.

## Typography

- Headings use Fraunces (`serif`): `display` once per page (home hero, invite greeting), `h1` for page titles, `h2` for sections, `h3` for card titles.
- Body text uses IBM Plex Sans (`sans`): `body` for running text, kept to about 68 characters a line; `small` for captions and helper text.
- Monospace accents use IBM Plex Mono (`mono`): `label` for dates, stack tags, coordinates and section eyebrows, always uppercase; `code` for inline code and code blocks.
- Load the three families from Google Fonts (see `components/bundle.css`).

## Spacing and layout

- Use only the spacing steps: `space-1`, `space-2`, `space-4`, `space-6`, `space-12`, `space-24`.
- Pad cards with `space-6` on desktop and `space-4` on mobile; separate page sections with `space-24` on desktop and `space-12` on mobile.
- Center content in a column up to 1120px wide; keep running text in a 680px measure.
- Design at phone width first: many recruiters open invite links on a phone.

## Borders, radii and depth

- Borders, not shadows: separate surfaces with `border` hairlines and the step from `surface` to `surface-raised`.
- Corners: `radius-sm` for tags, inputs and code; `radius-md` for buttons, cards and the chat window; `radius-lg` for travel photos and the invite hero panel.

## Imagery

- Travel photos are the hero of the personal side: show them large, cropped with intent, with `radius-lg` corners.
- Every photo gets a caption in `label` style (place · year) in `ink-muted`, and meaningful alt text.
- No stock photos and no AI-generated images of places I visited.

## Interaction and motion

- Focus: a 2px solid `focus-ring` outline with a 2px offset on every interactive element.
- Hover: buttons darken slightly; links keep their underline and change thickness.
- Motion is short (150–250ms) and functional: fades and small slides only. Under `prefers-reduced-motion: reduce`, show final states with no movement.
- The voice pitch never autoplays.

## Iconography

- No icon set has been chosen yet. When one is needed, use a single outline set at one stroke width and size it to the text it sits beside. Icons never replace a label on their own.
- Exception: the theme switch shows only a sun and a moon, because both are widely understood. It still has a text label for screen readers.
