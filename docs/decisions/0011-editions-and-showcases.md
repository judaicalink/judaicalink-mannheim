# 0011 Editions and showcases; the bar in its own shadow root, the dock for editions

Status: accepted · Date: 2026-11-27 · Amends [0002](0002-iris-sparql-platform-bar.md), [0007](0007-showcase-contract.md), [0008](0008-feedback.md)

## Context

The preserved sources (the Library of Haskala, the Encyclopedia of Russian Jewry, later haskala.net) are shown in a
design of their own, close to the original sites. Under the platform bar they looked like two sites stacked on each
other: two headers, two colour schemes, and the page's styles reached into the bar. They are also of another kind
than the views across the data of JudaicaLink (Compact Memory, Atlas, Footprints, Occupations): they keep a source,
the others are applications on the graph. A prototype on bee (2026-11-26, reviewed on a phone) settled the form.

## Decision

- **Two kinds** in the registry (`site/data/showcases.toml`, new field `kind`):
  - `edition`: a preserved source, static pages in its own design. Fully static: no server, no service of the
    platform at run time (search and maps run in the browser).
  - `showcase`: a view of JudaicaLink, an application or a demonstrator (Compact Memory, Atlas, Footprints,
    Occupations).
  The bar's menu, the start page and `/showcases/` list them in two groups. The dashboard, search and SPARQL are
  parts of the platform ("The knowledge graph"), neither kind.
- **The bar in a shadow root.** `/kit/1/header.html` is a `<jl-bar>` element with a declarative shadow root: the
  page's styles do not reach the bar and the bar's styles do not reach the page. A page may set `--jl-bar-bg`,
  `--jl-bar-fg`, `--jl-bar-accent` and `--jl-bar-line`; nothing else gets in. On narrow screens the bar's links move
  into a menu (an overlay).
- **The dock for editions.** An edition includes `/kit/1/dock.html` instead of `header.html`: no bar, but a round
  button in the top right corner (the JudaicaLink mark; on every page load it widens to "JudaicaLink Editions" and
  back). It opens the same menu as the bar: all editions, all showcases, the knowledge graph, project, feedback,
  production. Its colours are the opposite of the page's scheme, so that it stands out on any design; the menu
  follows the page's scheme. Hover effects only for a mouse (`hover: hover`), no movement while scrolling.
- **Kit 1 stays compatible:** the include path of the bar is unchanged, `dock.html` is new, `header.css` is kept
  for pages that still link it. Feedback (0008) is in the menu of both, through the hidden `data-jl-feedback` button
  next to the shadow root.
- **The download of an edition:** every edition offers itself as a ZIP (`/<path>/download/<name>.zip`, linked from
  its About page) that works opened from disk: relative links, the kit's stylesheet inside, no dock, the data of
  search and maps also as scripts. Made by the edition's build (`tools/portable.py`, the same file in every edition).

## Consequences

- The Library of Haskala (`/haskala/`) and the Encyclopedia of Russian Jewry (`/rujen/`, new) are editions;
  Compact Memory, Atlas, Footprints and Occupations are showcases and keep the bar.
- A showcase that styled the old bar's classes (`.jl-bar`, `.jl-nav`) no longer reaches it.
- Editions are complete products: online on the platform, offline as a download.
