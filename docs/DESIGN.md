# Design research

Reviewed 23 September 2026.

The references are useful examples of clear professional communication. No claim is made that a specific design caused hiring success or outperforms alternatives in a controlled study.

## References

- [Brittany Chiang](https://brittanychiang.com/) — concise role statement, curated experience and projects, direct links to source work, visible CV, and a writing section. Applied: a scannable story with outward paths to evidence, accessible anchors and meaningful project stages. The visual design and code are original.
- [Lee Robinson](https://leerob.com/) — personal writing, a direct biography and minimal interface. Applied: first-person language, clear point of view and selective content.
- [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) — automatic publishing from versioned source, with a separate validation and deployment job.

## Direction

A typographic, editorial portfolio for a senior infrastructure architect and product leader. A monochrome portrait, ink and white palette, a restrained lime accent, indexed sections and a five-vector panel connect a human introduction with engineering discipline. Typography and whitespace establish hierarchy; there are no simulated terminal panels or decorative performance claims.

The first screen answers who Sergey is, what he works on, where he is based and how to explore his career or CV. The page then develops his perspective, achievements, career, current areas of focus, writing and contact options. Career details can expand without forcing every visitor through a long CV. At Sergey's direction, independent initiatives are described only by their goals and total count, without product names or repository links. The children's application is omitted. Career contributions take priority over work in development.

## Implementation choices

- Static HTML for readable, searchable content without requiring JavaScript.
- Local font and portrait files; no third-party requests on page load.
- Semantic landmarks, heading hierarchy, keyboard focus, a skip link, native disclosures and reduced-motion support.
- Responsive grids collapse into a readable mobile sequence.
- A separate print layout uses the same content source as the website.
- Local browser editing plus GitHub revision history; a failed validation prevents deployment.
- Original source documents and private project assessments remain outside the public repository.

## Current presentation

Updated 15 November 2026. The biography retains its editorial layout and section flow. The name is the primary heading, with the existing headline beneath it. Warmer paper, a larger unframed portrait, quieter rules, more readable captions and restrained typography refine the existing identity.

The optional dark high-contrast theme changes the palette while preserving content, layout and interactions. A compact sun/moon button sits at the right of the header. Its target is 44px, its accessible name is stable, and `aria-pressed` communicates the selected state. Light is the default; the browser can retain a visitor's explicit selection. No-JavaScript reading does not depend on the switch.

| Role | Light | Dark high contrast |
| --- | --- | --- |
| Paper | `#f6f5ef` | `#151c21` |
| Main text | `#1c2520` | `#f0f2ed` |
| Secondary text | `#505d53` | `#b8c3c5` |
| Rules | `#cbd0c5` | `#465157` |
| Accent | `#d1f36a` | `#dfba77` |
| Secondary surface | `#eceee6` | `#1c262b` |
| Philosophy band | `#17211f` | `#202b30` |

The philosophy band has independent surface, text and selection tokens. Main text colors must not become its background, and selected lime/amber controls retain dark text in both themes. Focus and text-selection colors follow the active palette. Print rules reset the palette so a saved dark preference cannot produce white text on an unprinted background.

## CV preview and printing

The `/cv/` page uses a compact, always-light document layout with a portrait, contact and credentials sidebar. The main column presents the profile, achievements and professional experience. It uses the same profile JSON and selected portrait as the biography; no second career-content source is maintained.

The preview toolbar explains A4 export and invokes the browser's print dialog. The toolbar and guidance are excluded from print. On small screens the main CV content comes first and the sidebar follows. At print size, the two-column layout returns, margins are measured in millimeters, and job/achievement entries avoid page breaks inside them. Supported browsers add page numbers. The current profile was checked as a two-page Chrome PDF; page count is not hard-coded.

Inter remains the locally served screen font. Print uses Arial with a sans-serif fallback for reliable text extraction, including Czech characters. Date-range dashes are normalized to plain hyphens in the CV view. The PDF remains selectable/searchable and contains working website, LinkedIn and meeting links. Printing does not require the saved screen theme, background graphics, an account or an export service.
