import type { Course } from "@/lib/types";

export const htmlCss: Course = {
  slug: "html-css",
  title: "HTML & CSS",
  glyph: "html",
  category: "Web Development",
  level: "Beginner",
  blurb:
    "The two languages every website is made of. Learn them properly once.",
  description:
    "Frameworks change; the document and the box model do not. This course covers semantic HTML, the cascade, flexbox and grid layout, responsive design and accessible forms — the foundation under React, Tailwind and every other tool.",
  tags: ["frontend", "layout", "responsive", "accessibility"],
  outcomes: [
    "Write semantic, accessible HTML from scratch",
    "Understand the cascade, specificity and the box model",
    "Lay out pages with flexbox and grid",
    "Build responsive, mobile-first interfaces with accessible forms",
  ],
  lessons: [
    {
      slug: "semantic-html",
      title: "Semantic HTML",
      minutes: 15,
      summary: "The document skeleton and the elements that carry meaning.",
      content: `HTML describes meaning and structure. CSS handles presentation. Keeping that separation makes a page accessible, indexable and maintainable.

## The document skeleton

~~~html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Ada Lovelace — Notes</title>
    <meta name="description" content="Notes on analytical engines." />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header>...</header>
    <main>...</main>
    <footer>...</footer>
  </body>
</html>
~~~

\`lang\` helps screen readers pronounce content. The viewport tag is required for responsive layout. One \`h1\` per page, and heading levels should not skip.

## Structural elements

~~~html
<header>
  <nav aria-label="Main">
    <a href="/">Home</a>
    <a href="/courses">Courses</a>
  </nav>
</header>

<main>
  <article>
    <h1>Pointers in C</h1>
    <p>Published <time datetime="2026-11-28">28 Nov 2026</time></p>
    <section>
      <h2>Why addresses matter</h2>
      <p>...</p>
    </section>
  </article>

  <aside>
    <h2>Related</h2>
    <ul><li><a href="/c/arrays">Arrays</a></li></ul>
  </aside>
</main>

<footer>
  <p>CodeShelf</p>
</footer>
~~~

\`<div>\` and \`<span>\` carry no meaning. Use them only when no semantic element fits, and never as a replacement for \`<button>\` or \`<a>\`.

## Text elements

- \`<strong>\` importance, \`<em>\` stress (both affect screen-reader emphasis)
- \`<code>\` inline code, \`<pre>\` preformatted block
- \`<blockquote cite="...">\` quotation
- \`<figure>\` with \`<figcaption>\` for images with captions
- \`<ul>\`, \`<ol>\`, \`<dl>\` for lists

## Links versus buttons

A link navigates; a button performs an action. Using a \`<div onclick>\` breaks keyboard access and screen readers.

~~~html
<a href="/courses/python">Read the course</a>
<button type="button">Save progress</button>
~~~

## Images

~~~html
<img
  src="diagram.png"
  alt="Memory layout: stack grows down, heap grows up"
  width="640"
  height="360"
  loading="lazy"
/>
~~~

\`alt\` describes the content for people who cannot see it. Decorative images get \`alt=""\`. Always set width and height to prevent layout shift.

> If a screen reader would read your markup and hear "group group group link link", the page is div soup. Semantic elements are free accessibility.

## What to notice

- \`<div>\` and \`<span>\` carry no meaning; header, nav, main, article and section give screen readers and search engines a structure.
- A link navigates and a button performs an action — \`<div onclick>\` loses keyboard access and the screen-reader role.
- \`alt\` describes the image for someone who cannot see it, decorative images take \`alt=""\`, and width/height reserve space before the image loads.
- One \`h1\` per page, no skipped heading levels, and \`lang\` on \`<html>\` so the text is pronounced correctly.

## Exercise

Mark up a blog post using header, nav, main, article, section, aside, figure and footer. Check it with the browser's accessibility tree.`,
    },
    {
      slug: "css-and-box-model",
      title: "CSS, the cascade and the box model",
      minutes: 18,
      summary: "Why a rule applies, and why your padding makes the box bigger.",
      content: `## Selectors

~~~css
h1 { color: #11161d; }
.card { border: 1px solid #e4e1d8; }
nav a { text-decoration: none; }
button:hover { background: #eee; }
input:focus-visible { outline: 2px solid #4b45d6; }
.card > h2 { margin: 0; }
~~~

Prefer classes over deep descendant chains. \`:hover\`, \`:focus-visible\` and \`:disabled\` are states, not classes — let the browser track them.

## The cascade

When rules conflict, the winner is decided by:

1. **Origin and importance** — user agent < author < author \`!important\`
2. **Specificity** — inline (1000) > id (100) > class/attribute/pseudo-class (10) > element (1)
3. **Source order** — later wins

~~~css
.btn { color: blue; }
.btn.primary { color: white; }   /* 20 beats 10 */
~~~

Avoid \`!important\`. If you need it, the selector architecture is wrong.

## Custom properties

~~~css
:root {
  --ink: #11161d;
  --accent: #4b45d6;
  --space: 16px;
}

.button {
  color: var(--ink);
  padding: var(--space);
  background: var(--accent);
}
~~~

Variables are inherited and can be overridden in a subtree — the basis of theming.

## The box model

Every element is a content box plus padding, border and margin.

~~~css
* {
  box-sizing: border-box;
}
~~~

With \`border-box\`, \`width\` includes padding and border, which is what you almost always want.

~~~css
.card {
  width: 320px;
  padding: 24px;
  border: 1px solid #ddd;
  margin: 16px 0;
  border-radius: 12px;
}
~~~

## Display

- \`block\` — full width, new line (div, p, h1)
- \`inline\` — flows in text, no width/height (span, a)
- \`inline-block\` — flows but accepts box properties
- \`flex\`, \`grid\` — layout containers
- \`none\` — removed entirely (unlike \`visibility: hidden\`, which keeps space)

## Normal flow and margin collapsing

Vertical margins between siblings collapse to the larger of the two. That is why a heading's \`margin-top\` seems to escape its container. Padding, borders or flex/grid contexts prevent it.

> Debug a layout by adding a temporary \`outline: 1px solid red\` to the element. Outlines do not affect layout; borders do.

## What to notice

- Specificity breaks the tie: inline beats id, id beats class, class beats element, and source order decides the rest.
- With \`box-sizing: border-box\`, a declared \`width\` already contains padding and border, which is why the card stays 320px.
- Vertical margins between siblings collapse to the larger of the two — the reason a heading's \`margin-top\` can escape its container.
- \`display: none\` removes the element from layout while \`visibility: hidden\` keeps its space.

## Exercise

Build a card with an image, heading, paragraph and button. Give the card a fixed width, internal padding and a border radius, and confirm the total width matches what you set using \`border-box\`.`,
    },
    {
      slug: "flexbox-and-grid",
      title: "Flexbox and Grid",
      minutes: 20,
      summary: "One dimension with flex, two dimensions with grid.",
      content: `## Flexbox — a row or a column

~~~css
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toolbar .spacer {
  margin-left: auto;   /* pushes everything after it to the right */
}
~~~

Main axis properties:

- \`justify-content\`: \`flex-start\`, \`center\`, \`space-between\`, \`space-around\`
- \`align-items\`: cross-axis alignment
- \`gap\`: space between children, no margin hacks
- \`flex-wrap: wrap\` for multi-line rows

Child properties:

~~~css
.card {
  flex: 1 1 240px;   /* grow, shrink, basis */
}

.fixed {
  flex: 0 0 auto;
}

.fills {
  flex: 1;           /* take the remaining space */
}
~~~

\`flex: 1 1 240px\` with wrapping gives a responsive card row without media queries.

## Grid — rows and columns together

~~~css
.gallery {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}
~~~

\`auto-fill\` with \`minmax\` is the single most useful responsive rule: as many 240px columns as fit, each stretching equally.

Named areas make page layouts readable:

~~~css
.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  gap: 24px;
  min-height: 100vh;
}

.sidebar { grid-area: sidebar; }
.header  { grid-area: header; }
.main    { grid-area: main; }
~~~

Placing items:

~~~css
.feature {
  grid-column: 1 / -1;   /* full width */
  grid-row: span 2;
}
~~~

## Which one?

- Content flows in one direction and should size itself → flexbox
- You know the layout structure (rows and columns) → grid
- They compose: a grid cell can contain a flex row

## Alignment helpers

\`place-items: center\` on a grid container centers a single child both ways — the shortest centering trick in CSS.

~~~css
.hero {
  display: grid;
  place-items: center;
  min-height: 60vh;
}
~~~

> Avoid fixed heights on content containers. Let content define height, and use \`min-height\` when you need a floor.

## What to notice

- \`justify-content\` distributes space along the main axis; \`align-items\` aligns on the cross axis.
- \`flex: 1 1 240px\` with \`flex-wrap: wrap\` produces a responsive card row without a single media query.
- \`repeat(auto-fill, minmax(240px, 1fr))\` fits as many equal columns as the container allows.
- \`place-items: center\` on a grid container centres a single child both ways, which replaces the old absolute-positioning tricks.

## Exercise

Build a page with a sticky sidebar, a header and a main content area using grid areas, plus a card gallery that reflows automatically at any width. Use only grid and flex — no floats.`,
    },
    {
      slug: "responsive-and-forms",
      title: "Responsive design and forms",
      minutes: 18,
      summary: "Mobile-first CSS, fluid type, and forms people can actually use.",
      content: `## Mobile first

Write the base styles for small screens, then add complexity as space allows.

~~~css
.grid {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
}

@media (min-width: 700px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1000px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
~~~

Use \`min-width\` queries and \`em\` units — they respect browser zoom and user font settings.

## Fluid sizing

~~~css
h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.1;
}

.container {
  width: min(100% - 2rem, 1120px);
  margin-inline: auto;
}

img {
  max-width: 100%;
  height: auto;
}
~~~

\`clamp(min, preferred, max)\` removes most breakpoints for typography.

## Modern layout units

- \`fr\` — fraction of available grid space
- \`min()\`, \`max()\`, \`clamp()\` — fluid values
- \`dvh\` — dynamic viewport height, correct on mobile with browser chrome
- \`rem\` — relative to root font size; use for spacing and type
- \`ch\` — width of "0", ideal for measure (\`max-width: 65ch\`)

## Forms

~~~html
<form>
  <label for="email">Email</label>
  <input
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    required
    aria-describedby="email-hint"
  />
  <p id="email-hint">We only use this to send your progress report.</p>

  <button type="submit">Subscribe</button>
</form>
~~~

Rules that matter:

- Every input needs a \`<label for>\` — placeholder is not a label
- Correct \`type\` gives mobile keyboards and validation for free
- \`autocomplete\` values speed up real use
- Show errors in text, not only in red borders
- Never remove focus outlines; restyle them with \`:focus-visible\`

~~~css
input,
button,
textarea {
  font: inherit;
}

:focus-visible {
  outline: 2px solid #4b45d6;
  outline-offset: 2px;
}

button {
  min-height: 44px;   /* comfortable touch target */
}
~~~

## Respecting preferences

~~~css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
~~~

> Test at 320px wide and at 200% zoom. If the page still works, it works for almost everyone.

## What to notice

- Mobile first means base styles target the narrow screen and \`min-width\` queries add complexity as space appears.
- \`clamp(min, preferred, max)\` removes most typography breakpoints, and \`min(100% - 2rem, 1120px)\` does the same for containers.
- Every input needs a \`<label for>\`; a placeholder is not a label and disappears as soon as typing starts.
- Restyle focus with \`:focus-visible\` instead of removing the outline, and keep touch targets at least 44px tall.

## Exercise

Make a two-column layout collapse to one column on mobile, make the heading fluid with \`clamp\`, and build a labelled form with a visible focus ring and a 44px submit button.`,
    },
  ],
};
