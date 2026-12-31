# style guide

conventions for drawing new icons and artworks in this repository. read this before generating anything. the hard technical limits are enforced by `scripts/check-icons.mjs` and `scripts/check-svg.mjs`, so anything that passes `npm run verify` is structurally valid; the rest of this file is about looking like the set already here.

## icons

add `icons/<name>.svg` in kebab-case with this exact root:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
```

- allowed elements are `path`, `circle`, `rect`, `ellipse`, `line`, `polyline` and `polygon`. no ids, classes, inline hex colors, gradients, text, or external references. use `currentColor` everywhere.
- filled shapes and filled dots use `fill="currentColor" stroke="none"`.
- max 16 shapes per icon. if a glyph needs more, simplify it.
- register every icon in `sources/icons.json` with a `category` and `tags` (tags are the name split on `-`). use an existing category when one fits; only add a new category (with `id`, `label` and `blurb`) when none does. current categories: `interface`, `actions`, `files`, `commerce`, `comms`, `devices`, `arrows`, `media`, `shapes`, `numbers`, `transport`, `weather`, `food`, `sports`, `people`, `nature`, `buildings`, `health`, `education`, `gaming`, `text`, `security`, `household`, `symbols`, `tools`, `hobbies`, `zodiac`.
- draw original geometries in the bomba style. do not copy paths from lucide or any other icon set.

### styles

styles live in `sources/styles.json`; `line` is the default in `icons/`, `duotone` mirrors the same names in `icons/duotone/`, and `bold` mirrors them in `icons/bold/` with `stroke-width="2.25"` (declared as `stroke` in `sources/styles.json`). every style keeps the same 24px grid and root attributes apart from its style stroke, so `npm run verify` checks every directory.

- duotone adds a light wash to closed body shapes: `fill="currentColor" fill-opacity="0.18" data-duo=""`. preserve existing solid accents (`fill="currentColor" stroke="none"`) as they are; never put `data-duo` on them.
- start from `node scripts/derive-duotone.mjs <name> ...` (or `--all`, `--category <id>`, `--force`), then review the result at 32px and 16px and hand-fix any glyph whose wash reads wrong. committed svgs are the source of truth; the script is only a first pass.
- glyphs with no closed body to wash stay pure line. do not invent a backing shape just to force a fill. glyphs listed under `openFill` in `sources/duotone-overrides.json` are the reviewed exceptions where washing their open paths reads well.

### bold

`bold` is the same geometry as `line` with the root stroke raised to `2.25`. derive it with `node scripts/derive-bold.mjs --all` (or `npm run derive:bold -- <name>`); do not add duotone washes or new shapes. if a glyph clogs at 32px or 16px, simplify the line geometry first, then re-derive bold.
- a non-default style may be partial while a batch is in progress, but the goal is full coverage. `npm run verify` reports each style's coverage.

### texture

the set has a light hand-drawn texture on top of the strict monoline grid. apply it selectively, per glyph:

- keep the `1.75` stroke, round caps and joins, and a consistent corner radius (`rx` around `2` on rects, larger only on pills and device bodies).
- where the shape supports it at small sizes, add a dual-line echo (a second inner line following the contour) or a partial fill (one lobe, panel, or segment filled) so the glyph has density at 16px, not just 32px.
- where lines overlap or cross, break the line with a small negative-space gap instead of drawing through, so overlaps read cleanly.
- center every glyph in the 24px grid with a small safe margin (roughly `2` to `22`); glyphs should optically match the weight of their neighbours.
- simple stroke glyphs (arrows, checks, plus/minus) stay clean monoline. do not force echoes or fills onto shapes that do not support them.
- before committing a batch, render a contact sheet at 32px and 16px and redraw any glyph that reads as a different object at small size (for example a paddle that reads as a magnifier, or a weight that reads as a padlock).

## artworks

add `artworks/<name>.svg` with `viewBox="0 0 400 400"`, `preserveAspectRatio="xMidYMid slice"` and `aria-hidden="true"` on the root, then register it in `sources/artworks.json` (array order is showcase order).

- keep the canvas transparent: no full-viewbox background rect, no `-bg` gradients, no filters, radial gradients, clip paths, rasters, external references or text.
- use two-stop linear gradients for metal and screens only. prefix every gradient id per scene (for example `bmA-screen`) and keep ids unique within the file.
- every artwork needs at least 20 shapes and at least one stroked path. if removing an element drops the only stroked path, add a scene-native stroked detail (a chart line or a cable) on a screen instead.
- palette: deep teal `#07465F`, screen blues `#0B7FA8` to `#07465F`, sky `#88CBE4`, orange `#F47D41` and yellow `#F1C74F` as accents, ink `#171310`, paper white. yellow is an accent for dots, suns and small highlights, never a large fill.
- scenes are layered flat illustrations: devices, desks and figures centered on the transparent canvas, with screen content drawn as flat panels, bars and dots.
- never repeat ambient props across artworks: no yellow sticky notes, no coffee cups, and no ambient star/dot backgrounds. these were removed from every scene on purpose. details that belong to the scene itself (grass under a football, a hoop behind a basketball) are fine.
- render each finished artwork large and check it visually before committing.

## site rules

standing decisions that are easy to accidentally undo. keep them unless the maintainer says otherwise.

- keep the accepted yodlee light design and yodlee buttons in both themes, and keep the dark theme preserved.
- light theme changes colors only in fonts and footer. switching themes must never change fonts or the footer design.
- no orange or gold in site chrome (header, buttons, borders, dialog). artwork contents chosen by the maintainer are exempt.
- icons render as a lucide-style tile grid of fixed square cards. tiles do not shrink with the selected glyph size; the size control (16–48, default 32) changes only the glyph inside the tile.
- above the icons toolbar sits a liquid-glass style switcher (`line`, `duotone`, `bold`); the toolbar itself has no category chips: filtering is search-only (category ids and labels still match through search text). sorting is a single select with popularity (original featured set first, then release order), release date (newest first), and name (a–z), using the `order` field generated from `sources/icons.json` insertion order.
- icon deep links keep the old `#icon/<name>` form for the default line style; other styles use `#icon/<style>/<name>` (for example `#icon/duotone/search`). the selected style drives the grid, preview, svg download, copy svg and copy jsx; icons missing a style fall back to line.
- search must work with two words and no `&` (for example `commerce data`); an `&` typed in search is treated as the word "and".
- artworks live at `/artworks/` with per-artwork routes at `/artworks/<name>/`, searchable, and not on the homepage.
- the icon dialog defaults to a white surface, red ink `#E80032` (labelled only "red"), and size 128. the night surface is true black `#000000`. code is always visible in a fixed panel; there is no expanding "view code" step.
- footer credit stays as: developed and maintained by [Shadrackovsky Takakura](https://zuck30.github.io/zuck30).

## readme rules

these look like mistakes but are deliberate. do not "fix" them:

- the icons badge in `README.md` stays at 63 even though the set is much larger.
- the examples table in `README.md` stays at the original 63 icons, centered, with light/dark `<picture>` variants under `assets/readme-dark/`.
- the artwork showcase in `README.md` excludes `man-face`, `woman-face`, `headset` and `football`. those artworks are still live on the site; only the readme showcase omits them.

## workflow

- edit `sources/`, `icons/` and `artworks/` only. `data/` and `_artworks/` are generated by `scripts/build.mjs`; never hand-edit them.
- run `npm run verify` after every change (it rebuilds `data/` and runs both checkers). run `bundle exec jekyll build` after site, layout or style changes.
- after adding or removing icons, add the duotone and bold twins (or confirm duotone stays pure line) and run `npm run generate:frameworks`; commit the regenerated `framework/react/` and `framework/react-native/` bundles with the same change. never edit those bundles by hand.
- batch icon work in groups, verify after each group, and keep a running count so batches land on round totals.
- commit with a descriptive message (for example `add batch 11: 200 more icons, 2263 total`), push `main`, then confirm the live site serves the new count at `https://zuck30.github.io/bomba-icons/data/icons.json` and that new files return 200 (removed files should return 404).
- `_artworks/*.html` pages are generated and gitignored; ci runs `npm run verify` before the jekyll build, so detail routes exist on deploy without committing them.
