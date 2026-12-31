<p align="center">
  <img src="assets/logo.svg" width="160" alt="bomba icons logo">
</p>

# Bomba Icons

[![deploy](https://img.shields.io/badge/deploy-github%20pages-black)](https://github.com/zuck30/bomba-icons/actions/workflows/jekyll.yml)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fzuck30.github.io%2Fbomba-icons%2F&label=website)](https://zuck30.github.io/bomba-icons/)
[![jekyll](https://img.shields.io/badge/jekyll-3.10-cc0000?logo=jekyll&logoColor=white)](https://jekyllrb.com/)
[![ruby](https://img.shields.io/badge/ruby-3.3-cc342d?logo=ruby&logoColor=white)](https://www.ruby-lang.org/)
[![node](https://img.shields.io/badge/node-20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![icons](https://img.shields.io/badge/icons-63-161616)](data/icons.json)
[![artworks](https://img.shields.io/badge/artworks-23-161616)](data/artworks.json)
[![license](https://img.shields.io/badge/license-mit-black)](LICENSE)

Hand-drawn stroke icons and layered inline SVG scenes for front-end interfaces, as plain SVG files with transparent canvases shipped with a static Jekyll gallery for browsing, copying, and deep links.

## Styles

Every icon ships in three styles on the same 24 × 24 grid:

- **line** (default): the original hand-drawn monoline in `icons/<name>.svg`.
- **duotone**: the same line with a light `currentColor` wash on its closed body shapes in `icons/duotone/<name>.svg`. The wash uses `fill="currentColor" fill-opacity="0.18"` and a `data-duo` hook, so it tints with the glyph and can be restyled with CSS. Glyphs without a closed body stay pure line.
- **bold**: the same geometry with a heavier `2.25` stroke in `icons/bold/<name>.svg`.

## Examples

Every stroke icon in the set, rendered as plain files:

<div align="center">

<table align="center">
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/arrow-down.svg"><img src="icons/arrow-down.svg" width="30" alt="arrow-down"></picture><br><code>arrow-down</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/arrow-left.svg"><img src="icons/arrow-left.svg" width="30" alt="arrow-left"></picture><br><code>arrow-left</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/arrow-right.svg"><img src="icons/arrow-right.svg" width="30" alt="arrow-right"></picture><br><code>arrow-right</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/arrow-up-right.svg"><img src="icons/arrow-up-right.svg" width="30" alt="arrow-up-right"></picture><br><code>arrow-up-right</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/at-sign.svg"><img src="icons/at-sign.svg" width="30" alt="at-sign"></picture><br><code>at-sign</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/bag.svg"><img src="icons/bag.svg" width="30" alt="bag"></picture><br><code>bag</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/bell.svg"><img src="icons/bell.svg" width="30" alt="bell"></picture><br><code>bell</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/bookmark.svg"><img src="icons/bookmark.svg" width="30" alt="bookmark"></picture><br><code>bookmark</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/browser.svg"><img src="icons/browser.svg" width="30" alt="browser"></picture><br><code>browser</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/card.svg"><img src="icons/card.svg" width="30" alt="card"></picture><br><code>card</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cart.svg"><img src="icons/cart.svg" width="30" alt="cart"></picture><br><code>cart</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/chart-bar.svg"><img src="icons/chart-bar.svg" width="30" alt="chart-bar"></picture><br><code>chart-bar</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/chart-line.svg"><img src="icons/chart-line.svg" width="30" alt="chart-line"></picture><br><code>chart-line</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/chat.svg"><img src="icons/chat.svg" width="30" alt="chat"></picture><br><code>chat</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/check.svg"><img src="icons/check.svg" width="30" alt="check"></picture><br><code>check</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cloud.svg"><img src="icons/cloud.svg" width="30" alt="cloud"></picture><br><code>cloud</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/code.svg"><img src="icons/code.svg" width="30" alt="code"></picture><br><code>code</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/command.svg"><img src="icons/command.svg" width="30" alt="command"></picture><br><code>command</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/copy.svg"><img src="icons/copy.svg" width="30" alt="copy"></picture><br><code>copy</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cpu.svg"><img src="icons/cpu.svg" width="30" alt="cpu"></picture><br><code>cpu</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/cursor.svg"><img src="icons/cursor.svg" width="30" alt="cursor"></picture><br><code>cursor</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/database.svg"><img src="icons/database.svg" width="30" alt="database"></picture><br><code>database</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/download.svg"><img src="icons/download.svg" width="30" alt="download"></picture><br><code>download</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/external-link.svg"><img src="icons/external-link.svg" width="30" alt="external-link"></picture><br><code>external-link</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/eye.svg"><img src="icons/eye.svg" width="30" alt="eye"></picture><br><code>eye</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/file.svg"><img src="icons/file.svg" width="30" alt="file"></picture><br><code>file</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/file-code.svg"><img src="icons/file-code.svg" width="30" alt="file-code"></picture><br><code>file-code</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/folder.svg"><img src="icons/folder.svg" width="30" alt="folder"></picture><br><code>folder</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/git-branch.svg"><img src="icons/git-branch.svg" width="30" alt="git-branch"></picture><br><code>git-branch</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/globe.svg"><img src="icons/globe.svg" width="30" alt="globe"></picture><br><code>globe</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/grid.svg"><img src="icons/grid.svg" width="30" alt="grid"></picture><br><code>grid</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/image.svg"><img src="icons/image.svg" width="30" alt="image"></picture><br><code>image</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/laptop.svg"><img src="icons/laptop.svg" width="30" alt="laptop"></picture><br><code>laptop</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/layers.svg"><img src="icons/layers.svg" width="30" alt="layers"></picture><br><code>layers</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/link.svg"><img src="icons/link.svg" width="30" alt="link"></picture><br><code>link</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/lock.svg"><img src="icons/lock.svg" width="30" alt="lock"></picture><br><code>lock</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/mail.svg"><img src="icons/mail.svg" width="30" alt="mail"></picture><br><code>mail</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/menu.svg"><img src="icons/menu.svg" width="30" alt="menu"></picture><br><code>menu</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/monitor.svg"><img src="icons/monitor.svg" width="30" alt="monitor"></picture><br><code>monitor</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/moon.svg"><img src="icons/moon.svg" width="30" alt="moon"></picture><br><code>moon</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/more-horizontal.svg"><img src="icons/more-horizontal.svg" width="30" alt="more-horizontal"></picture><br><code>more-horizontal</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/package.svg"><img src="icons/package.svg" width="30" alt="package"></picture><br><code>package</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/palette.svg"><img src="icons/palette.svg" width="30" alt="palette"></picture><br><code>palette</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/percent.svg"><img src="icons/percent.svg" width="30" alt="percent"></picture><br><code>percent</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/phone.svg"><img src="icons/phone.svg" width="30" alt="phone"></picture><br><code>phone</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/play.svg"><img src="icons/play.svg" width="30" alt="play"></picture><br><code>play</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/plus.svg"><img src="icons/plus.svg" width="30" alt="plus"></picture><br><code>plus</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/receipt.svg"><img src="icons/receipt.svg" width="30" alt="receipt"></picture><br><code>receipt</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/rss.svg"><img src="icons/rss.svg" width="30" alt="rss"></picture><br><code>rss</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/search.svg"><img src="icons/search.svg" width="30" alt="search"></picture><br><code>search</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/send.svg"><img src="icons/send.svg" width="30" alt="send"></picture><br><code>send</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/share.svg"><img src="icons/share.svg" width="30" alt="share"></picture><br><code>share</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/shield-check.svg"><img src="icons/shield-check.svg" width="30" alt="shield-check"></picture><br><code>shield-check</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/sidebar.svg"><img src="icons/sidebar.svg" width="30" alt="sidebar"></picture><br><code>sidebar</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/sliders.svg"><img src="icons/sliders.svg" width="30" alt="sliders"></picture><br><code>sliders</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/sun.svg"><img src="icons/sun.svg" width="30" alt="sun"></picture><br><code>sun</code></td>
  </tr>
  <tr>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/tablet.svg"><img src="icons/tablet.svg" width="30" alt="tablet"></picture><br><code>tablet</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/tag.svg"><img src="icons/tag.svg" width="30" alt="tag"></picture><br><code>tag</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/terminal.svg"><img src="icons/terminal.svg" width="30" alt="terminal"></picture><br><code>terminal</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/upload.svg"><img src="icons/upload.svg" width="30" alt="upload"></picture><br><code>upload</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/wallet.svg"><img src="icons/wallet.svg" width="30" alt="wallet"></picture><br><code>wallet</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/wifi.svg"><img src="icons/wifi.svg" width="30" alt="wifi"></picture><br><code>wifi</code></td>
    <td align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme-dark/x.svg"><img src="icons/x.svg" width="30" alt="x"></picture><br><code>x</code></td>
  </tr>
</table>

</div>

All icons and artworks are transparent SVG files with no external dependencies.

## Usage

Reference an icon as an image:

```html
<img src="icons/search.svg" width="24" height="24" alt="">
```

Or inline it and tint it with `color` on a parent:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
  <circle cx="10.5" cy="10.5" r="6.5"/>
  <path d="M15.3 15.3l5.2 5.2"/>
</svg>
```

Icons ship with `width="24"` and `height="24"`. Artworks use `viewBox="0 0 400 400"` with `preserveAspectRatio="xMidYMid slice"`.

React, React Native and Flutter ship generated bundles or helpers below. Every other frontend stack uses the plain SVG files directly — inlined, fetched, imported raw, or included by the server — because SVG is just text and the files already ship in the npm package under `icons/`. That covers plain HTML, CSS and vanilla JavaScript/TypeScript, Web Components and Lit, htmx, Alpine.js, Vue/Nuxt, Svelte/SvelteKit, Angular, SolidJS, Preact, Qwik, Astro, and server-rendered templates in PHP, Python, Ruby, Go, Elixir, Java, ASP.NET and Node.

### React / Next.js

Install from npm, then import components by name. `package.json` points `main` at the generated React bundle in `framework/react/`, so plain React and Next.js both resolve it. The components are plain functions, so they work in Next.js server components with no `"use client"` needed:

```bash
npm install bomba-icons
```

```jsx
import { Search, ArrowRight } from 'bomba-icons';

<Search width={32} height={32} />
<ArrowRight className="icon" />
```

Props spread onto the underlying SVG, so `width`, `height`, `className` and `style` all work. Tint with CSS `color`, since icons use `currentColor`. If you would rather not install from npm, copy `framework/react/index.js` into your project wholesale — it is one self-contained file with one component per icon (2260 at last count).

For the duotone style, import from the `duotone` subpath. Duotone components also accept `duotoneColor` (defaults to `currentColor`) and `duotoneOpacity` (defaults to `0.18`):

```jsx
import { Search } from 'bomba-icons/duotone';

<Search width={32} height={32} duotoneColor="#88CBE4" duotoneOpacity={0.22} />
```

The plain SVG equivalent lives at `icons/duotone/search.svg`; override the wash from CSS with `svg [data-duo] { fill: #88CBE4; }`. The bold style works the same way from `bomba-icons/bold` (plain SVGs at `icons/bold/search.svg`): `import { Search } from 'bomba-icons/bold';`.

### React Native

Install `react-native-svg`, then install the icons the same way. The `react-native` field in `package.json` points Metro at the generated bundle in `framework/react-native/`:

```bash
npm install bomba-icons react-native-svg
```

```jsx
import { Search } from 'bomba-icons';

<Search width={32} height={32} stroke="#333" />
```

### Flutter

Icons are plain SVG files, so `flutter_svg` works directly. Copy `icons/` into your project as `assets/icons/`, declare them in `pubspec.yaml`, and tint with a color filter:

```yaml
dependencies:
  flutter_svg:
flutter:
  assets:
    - assets/icons/
```

```dart
SvgPicture.asset(
  'assets/icons/search.svg',
  width: 32,
  height: 32,
  colorFilter: ColorFilter.mode(Colors.black, BlendMode.srcIn),
)
```

Or copy `framework/flutter/bomba_icons.dart` into your project and use the `BombaIcon` widget, which wraps the same call and defaults to the ambient icon theme color.

### Plain HTML, CSS and Vanilla JavaScript / TypeScript

Inline the SVG for tinting, or reference it with `<img>`. For a tintable CSS-only icon, use the file as a mask over `currentColor`:

```css
.icon-search {
  width: 24px;
  height: 24px;
  background: currentColor;
  mask: url("icons/search.svg") center / contain no-repeat;
}
```

In vanilla JavaScript (TypeScript is the same with Vite/client types for `?raw` imports), fetch a file and inject it, or import it raw through a bundler:

```js
const svg = await (await fetch('icons/search.svg')).text();
document.querySelector('#search-slot').innerHTML = svg;
// or, with a bundler:
import searchSvg from 'bomba-icons/icons/search.svg?raw';
```

jQuery can do the same with `$('#search-slot').load('icons/search.svg')`.

### Web Components and Lit

Define one framework-agnostic custom element that loads an icon by name, then use the same tag in plain HTML, Lit, Vue, Angular, Svelte, Astro, htmx fragments and anywhere else custom elements upgrade:

```html
<bomba-icon data-name="search" data-size="32"></bomba-icon>
```

```js
class BombaIcon extends HTMLElement {
  async connectedCallback() {
    const name = this.dataset.name || 'search';
    const size = this.dataset.size || '24';
    const svg = await (await fetch(`icons/${name}.svg`)).text();
    this.innerHTML = svg;
    const root = this.querySelector('svg');
    root?.setAttribute('width', size);
    root?.setAttribute('height', size);
  }
}
customElements.define('bomba-icon', BombaIcon);
```

In Lit, a `<bomba-icon>` tag works as-is inside a template, or return the inline SVG directly from `render()` for a typed Lit component.

### HTMX

You need no icon JavaScript with htmx at all: the server returns a small HTML fragment containing the inline SVG, and htmx swaps it in. Any backend can serve that fragment — read the SVG file and return it as `text/html`, or include it from a template (see Server-Rendered Templates below).

Load one on page load:

```html
<span hx-get="/fragments/search-icon" hx-trigger="load" hx-swap="innerHTML"></span>
```

Or swap a button for the icon on click:

```html
<button hx-get="/fragments/search-icon" hx-trigger="click" hx-swap="outerHTML">
  <span>search</span>
</button>
```

Because the swapped SVG is inline, it tints with CSS `color` like any other inline icon, and the same fragment can be swapped into many targets.

### Alpine.js

Inline the SVG and drive visibility or tint from Alpine state, or fetch a file into Alpine data:

```html
<div x-data="{ icon: '' }" x-init="fetch('icons/search.svg').then(r => r.text()).then(h => icon = h)">
  <template x-if="icon"><span x-html="icon"></span></template>
</div>
```

### Vue / Nuxt

Import the raw SVG through Vite (Nuxt is Vite-based, so the same code works there) and render it with `v-html`, then size and tint it with CSS. For reuse, wrap this in one local `bomba-icon.vue` component that takes the raw string as a prop:

```vue
<script setup>
import searchSvg from 'bomba-icons/icons/search.svg?raw';
</script>

<template>
  <span class="bomba-icon" v-html="searchSvg"></span>
</template>

<style scoped>
.bomba-icon { color: inherit; }
.bomba-icon :deep(svg) { width: 32px; height: 32px; }
</style>
```

Pasting the inline SVG straight into a `.vue` template works too.

### Svelte / SvelteKit

The Vite `?raw` import works the same way with `{@html}`, and SvelteKit inherits it:

```svelte
<script>
  import searchSvg from 'bomba-icons/icons/search.svg?raw';
</script>

<span class="bomba-icon">{@html searchSvg}</span>

<style>
  .bomba-icon :global(svg) { width: 32px; height: 32px; }
</style>
```

Pasting the inline SVG straight into a `.svelte` file works too, with `export let size` props if you need a configurable wrapper.

### Angular

Paste the inline SVG into a component template — Angular templates accept SVG elements and attributes natively:

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-search-icon',
  standalone: true,
  template: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3l5.2 5.2"/></svg>`,
})
export class SearchIconComponent {}
```

Loading SVG files at runtime with `[innerHTML]` also works, but only bypass sanitization for trusted local files:

```ts
this.http.get('assets/icons/search.svg', { responseType: 'text' }).subscribe((svg) => {
  this.icon = this.sanitizer.bypassSecurityTrustHtml(svg);
});
```

### SolidJS, Preact and Qwik

The JSX markup copies over as-is. SolidJS and Preact take the kebab-case SVG attributes from the files, and Qwik takes the same markup inside a `component$`:

```jsx
export const Search = (props) => (
  <svg viewBox="0 0 24 24" width={props.size ?? 24} height={props.size ?? 24} fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.3 15.3l5.2 5.2" />
  </svg>
);
```

### Astro

Astro templates accept inline SVG directly. To reuse the shipped files, import one raw and inject it:

```astro
---
import searchSvg from 'bomba-icons/icons/search.svg?raw';
---
<Fragment set:html={searchSvg} />
```

React, Vue and Svelte islands inside Astro can use their own patterns above.

### Server-Rendered Templates

Any backend that can read or include a text file can return the inline SVG — PHP, Python, Ruby, Go, Elixir, Java, ASP.NET and Node templating all work the same way. Make one partial or helper per icon name, include the file, and tint the result with CSS `color`. Typical includes:

| Backend | Inline include |
| --- | --- |
| PHP / Blade / Twig | `<?= file_get_contents(__DIR__ . '/icons/search.svg') ?>` |
| Python / Jinja2 / Django | `{% include "icons/search.svg" %}` |
| Ruby / ERB / Rails | `<%= File.read(Rails.root.join('icons/search.svg')).html_safe %>` |
| Go `html/template` | `{{ template "search.svg" . }}` with the file parsed as a named template |
| Elixir / Phoenix HEEx | `raw(File.read!("icons/search.svg"))` |
| Java / Thymeleaf / JSP | `<jsp:include page="/icons/search.svg" />` |
| ASP.NET Razor / Blazor | a `Search.cshtml` partial (or Blazor component) containing the inline SVG |
| Node / EJS / Nunjucks / Pug | `<%- include('../icons/search.svg') %>` |

Only mark the result as safe HTML (`html_safe`, `raw`, `<%-`) for these trusted local files, never for user-supplied SVG.

## Gallery

The gallery at [zuck30.github.io/bomba-icons](https://zuck30.github.io/bomba-icons/) shows every icon in a searchable grid, switches between the line and duotone styles, copies SVG or JSX, and shows the scenes on paper, night and sky surfaces at `/artworks/`. It supports deep links such as `#icon/search` and `#icon/duotone/search`, routes such as `/artworks/analytics-desk/`, light and dark themes, and a `⌘K` command palette.

## Development

Node 20+ runs the build and validation scripts. Ruby 3.3 with Bundler runs the Jekyll site.

```sh
npm run verify             # Rebuild data/ and validate every SVG
bundle exec jekyll serve   # Gallery at http://localhost:4000
```

`data/icons.json`, `data/artworks.json`, `data/icons.js` and `data/artworks.js` are generated from `icons/`, `artworks/` and `sources/`. `data/icons.js` exposes `window.BOMBA_ICONS`; `data/artworks.js` exposes `window.BOMBA_ARTWORKS`. `npm run verify` also generates the Jekyll pages under `_artworks/` for each artwork route.

Pushes to `main` deploy the gallery to GitHub Pages through `.github/workflows/jekyll.yml`. The workflow runs `npm run verify`, builds the site with Jekyll, and publishes `_site`.

## Adding an Icon

Add `icons/<name>.svg` in kebab-case with the root attributes shown above. Allowed elements are `path`, `circle`, `rect`, `ellipse`, `line`, `polyline` and `polygon`. Keep `stroke="currentColor"`, `stroke-width="1.75"`, round caps and joins, and no inline hex, IDs, classes, gradients or text. Filled dots use `fill="currentColor" stroke="none"`.

Add the icon to `sources/icons.json` with a `category` and `tags`. For the duotone style, start with `node scripts/derive-duotone.mjs <name>` (or `npm run derive:duotone -- <name>`) and review `icons/duotone/<name>.svg`; derive bold with `node scripts/derive-bold.mjs <name>` (or `npm run derive:bold -- <name>`). Then run `npm run verify` and `npm run generate:frameworks`.

## Adding an Artwork

Add `artworks/<name>.svg` with `viewBox="0 0 400 400"`, `preserveAspectRatio="xMidYMid slice"` and `aria-hidden="true"` on the root. Keep the canvas transparent: no full-viewBox background rect, no `-bg` gradients, no filters, radial gradients, clip paths, rasters, external references or text. Use two-stop gradients for metal and screens only, prefix every gradient ID per scene, and include at least 20 shapes plus one stroked path.

Describe the scene in `sources/artworks.json` and add its name to `order`, then run `npm run verify`.

## License

MIT. See `LICENSE`.

## Artworks

<div align="center">

<table align="center">
  <tr>
    <td align="center"><img src="artworks/analytics-desk.svg" width="150" alt="analytics desk"><br><code>analytics-desk</code></td>
    <td align="center"><img src="artworks/design-system.svg" width="150" alt="design system"><br><code>design-system</code></td>
    <td align="center"><img src="artworks/terminal-desk.svg" width="150" alt="terminal desk"><br><code>terminal-desk</code></td>
    <td align="center"><img src="artworks/wireframe-to-ui.svg" width="150" alt="wireframe to ui"><br><code>wireframe-to-ui</code></td>
  </tr>
  <tr>
    <td align="center"><img src="artworks/responsive-web.svg" width="150" alt="responsive web"><br><code>responsive-web</code></td>
    <td align="center"><img src="artworks/commerce-flow.svg" width="150" alt="commerce flow"><br><code>commerce-flow</code></td>
    <td align="center"><img src="artworks/iphone-18.svg" width="150" alt="iphone 18"><br><code>iphone-18</code></td>
    <td align="center"><img src="artworks/pixel-10.svg" width="150" alt="google pixel 10"><br><code>pixel-10</code></td>
  </tr>
  <tr>
    <td align="center"><img src="artworks/samsung-galaxy.svg" width="150" alt="samsung galaxy"><br><code>samsung-galaxy</code></td>
    <td align="center"><img src="artworks/mac-mini.svg" width="150" alt="mac mini"><br><code>mac-mini</code></td>
    <td align="center"><img src="artworks/macbook-pro.svg" width="150" alt="macbook pro"><br><code>macbook-pro</code></td>
    <td align="center"><img src="artworks/macbook-air.svg" width="150" alt="macbook air"><br><code>macbook-air</code></td>
  </tr>
  <tr>
    <td align="center"><img src="artworks/windows-pc.svg" width="150" alt="windows pc"><br><code>windows-pc</code></td>
    <td align="center"><img src="artworks/linux-pc.svg" width="150" alt="linux pc"><br><code>linux-pc</code></td>
    <td align="center"><img src="artworks/ipod.svg" width="150" alt="ipod"><br><code>ipod</code></td>
    <td align="center"><img src="artworks/airpods.svg" width="150" alt="airpods"><br><code>airpods</code></td>
  </tr>
  <tr>
    <td align="center"><img src="artworks/manga-face.svg" width="150" alt="manga face"><br><code>manga-face</code></td>
    <td align="center"><img src="artworks/credit-cards.svg" width="150" alt="credit cards"><br><code>credit-cards</code></td>
    <td align="center"><img src="artworks/basketball.svg" width="150" alt="basketball"><br><code>basketball</code></td>
  </tr>
</table>

</div>
