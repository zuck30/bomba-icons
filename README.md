# bomba icons

[![deploy](https://img.shields.io/badge/deploy-github%20pages-black)](https://github.com/zuck30/bomba-icons/actions/workflows/jekyll.yml)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fzuck30.github.io%2Fbomba-icons%2F&label=website)](https://zuck30.github.io/bomba-icons/)
[![jekyll](https://img.shields.io/badge/jekyll-3.10-cc0000?logo=jekyll&logoColor=white)](https://jekyllrb.com/)
[![ruby](https://img.shields.io/badge/ruby-3.3-cc342d?logo=ruby&logoColor=white)](https://www.ruby-lang.org/)
[![node](https://img.shields.io/badge/node-20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![icons](https://img.shields.io/badge/icons-63-161616)](data/icons.json)
[![artworks](https://img.shields.io/badge/artworks-14-161616)](data/artworks.json)
[![license](https://img.shields.io/badge/license-mit-black)](LICENSE)

hand-drawn stroke icons and layered inline svg scenes for front-end interfaces.

plain svg files with transparent canvases, shipped with a static jekyll gallery for browsing, copying, and deep links.

<p>
  <img src="artworks/analytics-desk.svg" width="150" alt="analytics desk">
  <img src="artworks/design-system.svg" width="150" alt="design system">
  <img src="artworks/terminal-desk.svg" width="150" alt="terminal desk">
  <img src="artworks/wireframe-to-ui.svg" width="150" alt="wireframe to ui">
  <img src="artworks/responsive-web.svg" width="150" alt="responsive web">
  <img src="artworks/commerce-flow.svg" width="150" alt="commerce flow">
</p>

## examples

a few of the stroke icons, rendered as plain files:

<table>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/search.svg"><img src="icons/search.svg" width="30" alt="search"></picture><br><code>search</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/check.svg"><img src="icons/check.svg" width="30" alt="check"></picture><br><code>check</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/lock.svg"><img src="icons/lock.svg" width="30" alt="lock"></picture><br><code>lock</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/folder.svg"><img src="icons/folder.svg" width="30" alt="folder"></picture><br><code>folder</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/globe.svg"><img src="icons/globe.svg" width="30" alt="globe"></picture><br><code>globe</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cart.svg"><img src="icons/cart.svg" width="30" alt="cart"></picture><br><code>cart</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cloud.svg"><img src="icons/cloud.svg" width="30" alt="cloud"></picture><br><code>cloud</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/shield-check.svg"><img src="icons/shield-check.svg" width="30" alt="shield-check"></picture><br><code>shield-check</code></td>
  </tr>
</table>

all icons and artworks are transparent svg files with no external dependencies.

## usage

reference an icon as an image:

```html
<img src="icons/search.svg" width="24" height="24" alt="">
```

or inline it and tint it with `color` on a parent:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
  <circle cx="10.5" cy="10.5" r="6.5"/>
  <path d="M15.3 15.3l5.2 5.2"/>
</svg>
```

icons ship with `width="24"` and `height="24"`. artworks use `viewBox="0 0 400 400"` with `preserveAspectRatio="xMidYMid slice"`.

## gallery

the gallery at [zuck30.github.io/bomba-icons](https://zuck30.github.io/bomba-icons/) shows every icon in a searchable grid, copies svg or jsx, and shows the scenes on paper, night and sky surfaces at `/artworks/`. it supports deep links such as `#icon/search` and routes such as `/artworks/analytics-desk/`, light and dark themes, and a `⌘K` command palette.

## development

node 20+ runs the build and validation scripts. ruby 3.3 with bundler runs the jekyll site.

```sh
npm run verify             # rebuild data/ and validate every svg
bundle exec jekyll serve   # gallery at http://localhost:4000
```

`data/icons.json`, `data/artworks.json`, `data/icons.js` and `data/artworks.js` are generated from `icons/`, `artworks/` and `sources/`. `data/icons.js` exposes `window.BOMBA_ICONS`; `data/artworks.js` exposes `window.BOMBA_ARTWORKS`. `npm run verify` also generates the jekyll pages under `_artworks/` for each artwork route.

pushes to `main` deploy the gallery to github pages through `.github/workflows/jekyll.yml`. the workflow runs `npm run verify`, builds the site with jekyll, and publishes `_site`.

## adding an icon

add `icons/<name>.svg` in kebab-case with the root attributes shown above. allowed elements are `path`, `circle`, `rect`, `ellipse`, `line`, `polyline` and `polygon`. keep `stroke="currentColor"`, `stroke-width="1.75"`, round caps and joins, and no inline hex, ids, classes, gradients or text. filled dots use `fill="currentColor" stroke="none"`.

add the icon to `sources/icons.json` with a `category` and `tags`, then run `npm run verify`.

## adding an artwork

add `artworks/<name>.svg` with `viewBox="0 0 400 400"`, `preserveAspectRatio="xMidYMid slice"` and `aria-hidden="true"` on the root. keep the canvas transparent: no full-viewbox background rect, no `-bg` gradients, no filters, radial gradients, clip paths, rasters, external references or text. use two-stop gradients for metal and screens only, prefix every gradient id per scene, and include at least 20 shapes plus one stroked path.

describe the scene in `sources/artworks.json` and add its name to `order`, then run `npm run verify`.

## license

mit. see `LICENSE`.
