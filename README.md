# bomba icons

icons and svg scenes for front-end engineers with good taste in ui.

63 hand-drawn stroke icons on a 24px grid and 6 layered inline svg scenes, plus a jekyll gallery that deploys to github pages. plain files only: no dependencies, no tracking, no runtime.

## artwork previews

| | | |
| --- | --- | --- |
| ![analytics desk](artworks/analytics-desk.svg) | ![design system](artworks/design-system.svg) | ![terminal desk](artworks/terminal-desk.svg) |
| ![wireframe to ui](artworks/wireframe-to-ui.svg) | ![responsive web](artworks/responsive-web.svg) | ![commerce flow](artworks/commerce-flow.svg) |

all icons and artworks are transparent svg files. the six scenes above are embedded straight from `artworks/`.

## what is inside

- 63 icons in `icons/`: one stroke family on a 24 × 24 grid, `1.75` stroke width, round caps and joins, `currentColor`, no hard-coded hex. filled dots are the only fills.
- 6 artworks in `artworks/`: 400 × 400 layered desk scenes with transparent canvases, two-stop metal and screen ramps, and prefixed ids per scene.
- generated manifests in `data/`: `data/icons.json`, `data/artworks.json`, and browser-ready `data/icons.js` / `data/artworks.js` (`window.BOMBA_ICONS`, `window.BOMBA_ARTWORKS`).
- sources in `sources/`: category, tags and copy for every icon and artwork.
- gallery site: `index.html`, `assets/site.css`, `assets/site.js`, bundled fonts in `assets/fonts/`, and jekyll layouts in `_layouts/` and `_includes/`.
- scripts in `scripts/`: zero-dependency node scripts for building manifests and validating every svg.

## icon categories

| category | count | focus |
| --- | --- | --- |
| `interface` | 13 | navigation, layout, theme |
| `actions` | 12 | verbs, states, arrows |
| `files` | 10 | files, code, repos, data, play |
| `commerce` | 9 | shop, payments, charts |
| `comms` | 7 | mail, chat, links, rss |
| `devices` | 12 | screens, cloud, network, browser |

## artworks

| # | scene | file | id prefix | props |
| --- | --- | --- | --- | --- |
| 01 | analytics desk | `artworks/analytics-desk.svg` | `bmA-` | monitor, laptop, keyboard, coffee |
| 02 | design system | `artworks/design-system.svg` | `bmB-` | studio display, layers, inspector, mac mini |
| 03 | terminal desk | `artworks/terminal-desk.svg` | `bmC-` | code editor, floating terminal, coffee |
| 04 | wireframe to ui | `artworks/wireframe-to-ui.svg` | `bmF-` | tablet sketch, phone ui, stylus, sticky note |
| 05 | responsive web | `artworks/responsive-web.svg` | `bmE-` | laptop, tablet, phone, one landing page |
| 06 | commerce flow | `artworks/commerce-flow.svg` | `bmD-` | product page, checkout, confirmation, bag |

## quick start

use the files directly, or copy snippets from the gallery. inline icons when you need to tint them; reference them as images when you do not.

```html
<img src="icons/search.svg" width="24" height="24" alt="">

<!-- inline: tint with color on a parent, resize with width/height or css -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
  <circle cx="10.5" cy="10.5" r="6.5"/>
  <path d="M15.3 15.3l5.2 5.2"/>
</svg>
```

preview the gallery locally:

```sh
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```

rebuild manifests and validate the whole set after any edit:

```sh
npm run verify
```

## the gallery site

`index.html` is a jekyll page rendered from the generated `data/*.js` manifests. no framework, no external requests at runtime.

- search icons by name or tag, press `/` to focus the search, filter by category, preview at 16, 20, 24, 32 or 48px
- open any icon for svg and jsx snippets with camelCase attributes, copy or download, preview on paper, white, sky, night, ink or orange surfaces with six ink colors and a 24–160px size slider
- artworks gallery with paper, night and sky surfaces; open a scene for copy, download, source and prev/next navigation
- shareable deep links: `#icon/search`, `#artwork/analytics-desk`
- command palette with `⌘K` or `Ctrl+K` to search sections, icons and artworks
- light and dark theme, stored in `localStorage`
- keyboard friendly: native `<dialog>` focus handling, escape closes dialogs and the palette

### hosting on github pages

deployment runs through github actions in `.github/workflows/jekyll.yml`, the same flow as a classic ruby jekyll pages site:

1. push to `main` (or run the workflow manually)
2. node runs `npm run verify` to rebuild `data/` and validate every svg
3. ruby 3.3 with the `github-pages` gem builds `_site` using the pages `baseurl`
4. `actions/deploy-pages` publishes the artifact

in the repository settings, set pages → build and deployment → source to github actions. no local build output is committed; `_site/` and `.jekyll-cache/` are ignored.

## adding an icon

1. add `icons/<name>.svg` in kebab-case with the exact root attributes below. allowed elements: `path`, `circle`, `rect`, `ellipse`, `line`, `polyline`, `polygon`. no ids, classes, inline hex, gradients or text. filled dots use `fill="currentColor" stroke="none"`.
2. add an entry to `sources/icons.json` under `icons` with `category` and `tags`. categories live at the top of the same file.
3. run `npm run verify` and check the new icon in the gallery.

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
  <path d="M4 12h16"/>
</svg>
```

## adding an artwork

1. add `artworks/<name>.svg` with `viewBox="0 0 400 400"`, `preserveAspectRatio="xMidYMid slice"` and `aria-hidden="true"` on the root.
2. draw a transparent scene: no full-viewbox background rect, no `-bg` gradients, no filters, radial gradients, clip paths, rasters, external references or text. use two-stop gradients for metal and screens only, prefix every gradient id per scene, and keep at least 20 shapes plus one stroked path.
3. describe it in `sources/artworks.json` (`title`, `description`, `tags`) and place the name in `order`.
4. run `node scripts/check-svg.mjs artworks` or `npm run verify`.

the scene palette: navy `#07465F`, mid `#0071A5`, light `#88CBE4`, orange `#F47D41`, yellow `#F1C74F`, desk `#A9C4D3` with edge `#7FA3B8`, screen paper `#EAF6FB`.

## manifests

`data/icons.json`:

```json
{
  "name": "bomba-icons",
  "version": "1.0.0",
  "grid": 24,
  "stroke": 1.75,
  "count": 63,
  "categories": [{ "id": "interface", "label": "interface", "blurb": "navigation, layout, theme" }],
  "icons": [
    {
      "name": "search",
      "category": "interface",
      "tags": ["find", "magnifier", "query", "lookup"],
      "svg": "<svg ...>...</svg>"
    }
  ]
}
```

`data/artworks.json` follows the same idea with `viewBox: "0 0 400 400"` and an `artworks` array of `{ name, index, title, description, tags, svg }`. `data/icons.js` and `data/artworks.js` expose the same objects as `window.BOMBA_ICONS` and `window.BOMBA_ARTWORKS` for script-tag consumers.

## commands

| command | what it does |
| --- | --- |
| `npm run build` | rebuild `data/*.json` and `data/*.js` from `icons/`, `artworks/` and `sources/` |
| `npm run check` | validate every icon and artwork |
| `npm run verify` | build, then check |
| `bundle exec jekyll serve` | serve the gallery at `http://localhost:4000` |
| `bundle exec jekyll build` | write the static site to `_site/` |

the scripts need node 18+ and zero packages. the jekyll site uses the `github-pages` gem pinned in `Gemfile.lock` with ruby 3.3.

## project layout

```text
bomba-icons/
├── icons/                  63 stroke icons, one svg per icon
├── artworks/               6 layered 400 × 400 inline scenes
├── sources/                icons.json + artworks.json (category, tags, copy)
├── data/                   generated icons/artworks .json and .js manifests
├── scripts/                build.mjs, check-icons.mjs, check-svg.mjs
├── assets/                 site.css, site.js and fonts for the gallery
├── _layouts/ _includes/    jekyll layout, header, footer, dialogs, command palette
├── _config.yml             jekyll config and excludes
├── Gemfile Gemfile.lock    ruby gems for github pages
├── .github/workflows/      jekyll.yml pages deployment
├── index.html              gallery page
├── LICENSE                 mit
└── package.json            npm scripts
```

## license

mit. see `LICENSE`. free for personal and commercial work.
