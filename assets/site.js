/* bomba icons — showcase site interactions (no dependencies) */
(function () {
  'use strict';

  var ICON_DATA = window.BOMBA_ICONS || { categories: [], icons: [] };
  var ART_DATA = window.BOMBA_ARTWORKS || { artworks: [] };
  var STYLE_DATA = ICON_DATA.styles && ICON_DATA.styles.length ? ICON_DATA.styles : [{ id: 'line', label: 'line', dir: 'icons', default: true }];
  var DEFAULT_STYLE = STYLE_DATA.find(function (s) { return s.default; }) || STYLE_DATA[0];
  var DEFAULT_STYLE_ID = DEFAULT_STYLE.id;
  var BASE = window.BOMBA_BASE || '/';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function asset(path) { return BASE + path; }

  var root = document.documentElement;
  var iconByName = new Map(ICON_DATA.icons.map(function (i) { return [i.name, i]; }));
  var artByName = new Map(ART_DATA.artworks.map(function (a) { return [a.name, a]; }));
  var categoryById = new Map(ICON_DATA.categories.map(function (c) { return [c.id, c]; }));
  var styleById = new Map(STYLE_DATA.map(function (s) { return [s.id, s]; }));

  function hasStyle(icon, styleId) {
    if (!styleId || styleId === DEFAULT_STYLE_ID) return true;
    return Boolean(icon.styleSvgs && icon.styleSvgs[styleId]);
  }
  function iconSvg(icon, styleId) {
    if (styleId && styleId !== DEFAULT_STYLE_ID && icon.styleSvgs && icon.styleSvgs[styleId]) return icon.styleSvgs[styleId];
    return icon.svg;
  }
  function styleDir(styleId) {
    var style = styleById.get(styleId);
    return style && style.dir ? style.dir : 'icons';
  }
  function iconHash(name, styleId) {
    if (!styleId || styleId === DEFAULT_STYLE_ID) return '#icon/' + name;
    return '#icon/' + styleId + '/' + name;
  }

  function uiIcon(name) {
    var icon = iconByName.get(name);
    return icon ? icon.svg : '';
  }
  function catLabel(id) {
    var c = categoryById.get(id);
    return c ? c.label : id;
  }
  function scopeSvgIds(svg, scope) {
    return svg
      .replace(/\bid="([^"]+)"/g, function (m, id) { return 'id="' + scope + '-' + id + '"'; })
      .replace(/url\(#([^)]+)\)/g, function (m, id) { return 'url(#' + scope + '-' + id + ')'; });
  }

  /* ── clipboard + toast ─────────────────────────────────────── */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  /* flash helpers keep the default button html in a WeakMap */
  var baseHtml = new WeakMap();
  function setBtn(btn, html) {
    baseHtml.set(btn, html);
    clearTimeout(btn._t);
    btn.classList.remove('copied');
    btn.innerHTML = html;
  }
  function flashCopied(btn, label) {
    var restore = baseHtml.get(btn) || btn.innerHTML;
    clearTimeout(btn._t);
    btn.classList.add('copied');
    btn.innerHTML = uiIcon('check') + '<span>' + esc(label || 'copied') + '</span>';
    btn._t = setTimeout(function () {
      btn.classList.remove('copied');
      btn.innerHTML = restore;
    }, 1500);
  }
  function flashIconOnly(btn) {
    var restore = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = uiIcon('check');
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      btn.classList.remove('copied');
      btn.innerHTML = restore;
    }, 1400);
  }

  /* ── theme ─────────────────────────────────────────────────── */
  var themeBtn = $('#theme-toggle');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0f0f11' : '#fafffd');
  }
  function renderThemeBtn() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = uiIcon(dark ? 'moon' : 'sun');
    themeBtn.setAttribute('aria-label', 'toggle theme');
    themeBtn.title = dark ? 'switch to light theme' : 'switch to dark theme';
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') !== 'dark';
    applyTheme(next);
    try { localStorage.setItem('bomba-theme', next ? 'dark' : 'light'); } catch (e) {}
    renderThemeBtn();
  });
  if (darkQuery.addEventListener) {
    darkQuery.addEventListener('change', function (e) {
      var stored = null;
      try { stored = localStorage.getItem('bomba-theme'); } catch (err) {}
      if (stored) return;
      applyTheme(e.matches);
      renderThemeBtn();
    });
  }

  /* ── icons browser ─────────────────────────────────────────── */
  var iconGrid = $('#icon-grid');
  var iconSearch = $('#icon-search');
  var iconClear = $('#icon-clear');
  var iconEmpty = $('#icon-empty');
  var sizeControl = $('#size-control');
  var iconSort = $('#icon-sort');
  var iconPagination = $('#icon-pagination');
  var iconPageStatus = $('#icon-pagination-status');
  var iconPageControls = $('#icon-pagination-controls');
  var styleControl = $('#style-control');
  var styleControlWrap = $('#style-control-wrap');
  var ICON_PAGE_SIZE = 48;
  var storedStyle = null;
  try { storedStyle = localStorage.getItem('bomba-icon-style'); } catch (e) {}
  var initialStyle = styleById.has(storedStyle) ? storedStyle : DEFAULT_STYLE_ID;
  var iconState = { query: '', sort: 'popularity', size: 32, style: initialStyle, page: 1, results: [] };

  function renderStyleControl() {
    if (!styleControl) return;
    if (STYLE_DATA.length <= 1) {
      if (styleControlWrap) styleControlWrap.hidden = true;
      return;
    }
    var activeIndex = Math.max(0, STYLE_DATA.findIndex(function (s) { return s.id === iconState.style; }));
    styleControl.style.setProperty('--style-count', STYLE_DATA.length);
    styleControl.style.setProperty('--style-index', activeIndex);
    styleControl.innerHTML = '<span class="glass-switch-thumb" aria-hidden="true"></span>' + STYLE_DATA.map(function (s) {
      var count = s.complete ? (s.count || ICON_DATA.icons.length) + ' icons' : (s.count || 0) + ' of ' + ICON_DATA.icons.length + ' icons';
      return '<button type="button" data-icon-style="' + esc(s.id) + '" aria-pressed="' + (s.id === iconState.style ? 'true' : 'false') + '" title="' + esc((s.blurb || s.label) + ' (' + count + ')') + '">' + esc(s.label) + '</button>';
    }).join('');
  }
  function setIconStyle(styleId, fromUser) {
    if (!styleById.has(styleId)) return;
    var changed = iconState.style !== styleId;
    iconState.style = styleId;
    if (fromUser) {
      try { localStorage.setItem('bomba-icon-style', styleId); } catch (e) {}
    }
    renderStyleControl();
    if (changed) renderIcons();
    if (iconDetail.name) {
      renderIconDialog();
      if (iconDialog.open) {
        try { history.replaceState(null, '', iconHash(iconDetail.name, iconState.style)); } catch (e) {}
      }
    }
  }
  renderStyleControl();
  if (styleControl) styleControl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-icon-style]');
    if (!btn) return;
    setIconStyle(btn.dataset.iconStyle, true);
  });

  function sortIcons(list) {
    var sorted = list.slice();
    if (iconState.sort === 'name') {
      sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (iconState.sort === 'release') {
      sorted.sort(function (a, b) { return (b.order || 0) - (a.order || 0); });
    } else {
      // popularity: the original featured set (first 63 by release order) first, then release order
      sorted.sort(function (a, b) {
        var pa = (a.order || 0) < 63 ? 0 : 1;
        var pb = (b.order || 0) < 63 ? 0 : 1;
        return pa - pb || (a.order || 0) - (b.order || 0);
      });
    }
    return sorted;
  }

  function filterIcons() {
    var tokens = iconState.query.toLowerCase().replace(/&/g, ' and ').split(/\s+/).filter(Boolean);
    var filtered = ICON_DATA.icons.filter(function (icon) {
      if (!tokens.length) return true;
      var hay = (icon.name + ' ' + icon.category + ' ' + catLabel(icon.category) + ' ' + (icon.tags || []).join(' ')).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    return sortIcons(filtered);
  }

  function iconPageList(current, total) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var nums = [1, total];
    for (var p = current - 2; p <= current + 2; p++) {
      if (p > 1 && p < total && nums.indexOf(p) === -1) nums.push(p);
    }
    nums.sort(function (a, b) { return a - b; });
    var out = [];
    var prev = 0;
    nums.forEach(function (n) {
      if (prev && n - prev > 1) out.push('\u2026');
      out.push(n);
      prev = n;
    });
    return out;
  }

  function renderPagination(total, totalPages, start) {
    if (!iconPagination || !iconPageControls || !iconPageStatus) return;
    if (!total) {
      iconPagination.hidden = true;
      iconPageControls.innerHTML = '';
      iconPageStatus.textContent = '';
      return;
    }
    iconPagination.hidden = false;
    var end = Math.min(start + ICON_PAGE_SIZE, total);
    iconPageStatus.textContent = 'page ' + iconState.page + ' of ' + totalPages + ' \u00B7 ' + (start + 1) + '\u2013' + end + ' of ' + total + ' icons';
    var html = '<button class="icon-page-btn" type="button" data-page-step="-1" aria-label="previous page"' + (iconState.page <= 1 ? ' disabled' : '') + '>prev</button>';
    iconPageList(iconState.page, totalPages).forEach(function (token) {
      if (token === '\u2026') {
        html += '<span class="icon-page-ellipsis" aria-hidden="true">\u2026</span>';
      } else {
        html += '<button class="icon-page-btn" type="button" data-page="' + token + '"' +
          (token === iconState.page ? ' aria-current="page"' : '') +
          ' aria-label="page ' + token + '">' + token + '</button>';
      }
    });
    html += '<button class="icon-page-btn" type="button" data-page-step="1" aria-label="next page"' + (iconState.page >= totalPages ? ' disabled' : '') + '>next</button>';
    iconPageControls.innerHTML = html;
  }

  function renderIcons() {
    if (!iconGrid) return;
    var results = filterIcons();
    iconState.results = results;
    var totalPages = Math.max(1, Math.ceil(results.length / ICON_PAGE_SIZE));
    if (iconState.page > totalPages) iconState.page = totalPages;
    if (iconState.page < 1) iconState.page = 1;
    var start = (iconState.page - 1) * ICON_PAGE_SIZE;
    var pageResults = results.slice(start, start + ICON_PAGE_SIZE);
    iconGrid.style.setProperty('--icon-size', iconState.size + 'px');
    iconGrid.innerHTML = pageResults.map(function (icon) {
      return '<article class="icon-tile" data-name="' + esc(icon.name) + '">' +
        '<button class="icon-tile-main" type="button" data-open-icon="' + esc(icon.name) + '" aria-label="inspect ' + esc(icon.name) + ' icon">' +
          '<span class="icon-tile-glyph" aria-hidden="true">' + iconSvg(icon, iconState.style) + '</span>' +
          '<span class="icon-tile-name">' + esc(icon.name) + '</span>' +
        '</button>' +
        '<button class="icon-tile-copy" type="button" data-copy-icon="' + esc(icon.name) + '" aria-label="copy ' + esc(icon.name) + ' svg" title="copy svg">' + uiIcon('copy') + '</button>' +
      '</article>';
    }).join('');

    var none = results.length === 0;
    iconEmpty.hidden = !none;
    iconGrid.hidden = none;
    renderPagination(results.length, totalPages, start);
    if (none) {
      $('#icon-empty-query').textContent = iconState.query ? '\u201C' + iconState.query + '\u201D' : 'these filters';
    }
    iconClear.hidden = !iconState.query;
    if (iconDialog.open && iconDetail.name) renderIconDialog();
  }

  if (iconSearch) iconSearch.addEventListener('input', function () {
    iconState.query = iconSearch.value.trim();
    iconState.page = 1;
    renderIcons();
  });
  if (iconSearch) iconSearch.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && iconSearch.value) {
      e.stopPropagation();
      iconSearch.value = '';
      iconState.query = '';
      iconState.page = 1;
      renderIcons();
    }
  });
  if (iconClear) iconClear.addEventListener('click', function () {
    iconSearch.value = '';
    iconState.query = '';
    iconState.page = 1;
    renderIcons();
    iconSearch.focus();
  });
  if ($('#icon-empty-reset')) $('#icon-empty-reset').addEventListener('click', function () {
    iconSearch.value = '';
    iconState.query = '';
    iconState.sort = 'popularity';
    if (iconSort) iconSort.value = 'popularity';
    iconState.page = 1;
    renderIcons();
    iconSearch.focus();
  });
  if (iconSort) iconSort.addEventListener('change', function () {
    iconState.sort = iconSort.value;
    iconState.page = 1;
    renderIcons();
  });
  function setIconPage(page) {
    if (!page || page < 1 || page === iconState.page) return;
    iconState.page = page;
    renderIcons();
    if (iconGrid) {
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      iconGrid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }
  if (iconPageControls) iconPageControls.addEventListener('click', function (e) {
    var stepBtn = e.target.closest('button[data-page-step]');
    if (stepBtn) {
      if (stepBtn.disabled) return;
      setIconPage(iconState.page + Number(stepBtn.dataset.pageStep));
      return;
    }
    var btn = e.target.closest('button[data-page]');
    if (!btn || btn.disabled) return;
    setIconPage(Number(btn.dataset.page));
  });
  if (sizeControl) sizeControl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-size]');
    if (!btn) return;
    iconState.size = Number(btn.dataset.size);
    $$('button', sizeControl).forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    iconGrid.style.setProperty('--icon-size', iconState.size + 'px');
  });

  if (iconGrid) iconGrid.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-open-icon]');
    if (openBtn) { navigateTo(iconHash(openBtn.dataset.openIcon, iconState.style)); return; }
    var copyBtn = e.target.closest('[data-copy-icon]');
    if (copyBtn) copyQuickIcon(copyBtn.dataset.copyIcon, copyBtn);
  });

  function copyQuickIcon(name, btn) {
    var icon = iconByName.get(name);
    if (!icon) return;
    copyText(iconSvg(icon, iconState.style)).then(function (ok) {
      if (ok) { toast('copied ' + name + '.svg'); flashIconOnly(btn); }
      else toast('copy failed \u2014 open the icon and copy the code');
    });
  }

  // "/" focuses search
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    if ($('#commandPalette').classList.contains('open')) return;
    var searchTarget = iconSearch || $('#art-search');
    if (!searchTarget) return;
    e.preventDefault();
    searchTarget.focus();
    searchTarget.select();
  });

  /* ── svg → jsx ─────────────────────────────────────────────── */
  var ATTR_MAP = {
    'stroke-width': 'strokeWidth',
    'stroke-linecap': 'strokeLinecap',
    'stroke-linejoin': 'strokeLinejoin',
    'stroke-dasharray': 'strokeDasharray',
    'stroke-dashoffset': 'strokeDashoffset',
    'stroke-opacity': 'strokeOpacity',
    'stroke-miterlimit': 'strokeMiterlimit',
    'fill-rule': 'fillRule',
    'fill-opacity': 'fillOpacity',
    'clip-rule': 'clipRule',
    'clip-path': 'clipPath',
    'class': 'className'
  };
  function pascal(name) {
    return name.split('-').map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1); }).join('') + 'Icon';
  }
  function iconToJsx(icon, styleId) {
    var activeStyle = styleId || iconState.style;
    var svg = iconSvg(icon, activeStyle);
    var innerMatch = svg.match(/^<svg\b[^>]*>([\s\S]*)<\/svg>$/);
    var inner = innerMatch ? innerMatch[1].trim() : '';
    var tags = inner.match(/<[^>]+>/g) || [];
    var duotone = Boolean(activeStyle && activeStyle !== DEFAULT_STYLE_ID && hasStyle(icon, activeStyle));
    var lines = tags.map(function (tag) {
      var m = tag.match(/^<([a-zA-Z]+)\b([^>]*?)\/?>$/);
      if (!m) return tag;
      var raw = m[2].trim();
      var isDuoShape = /\bdata-duo=/.test(raw);
      var attrs = '';
      raw.replace(/([a-zA-Z:-]+)="([^"]*)"/g, function (mm, k, v) {
        if (isDuoShape && (k === 'data-duo' || k === 'fill' || k === 'fill-opacity')) return '';
        attrs += ' ' + (ATTR_MAP[k] || k) + '="' + v + '"';
        return '';
      });
      if (isDuoShape) attrs += ' fill={duotoneColor} fillOpacity={duotoneOpacity}';
      return '<' + m[1] + attrs + ' />';
    });
    var params = duotone
      ? "size = 24, duotoneColor = 'currentColor', duotoneOpacity = 0.18, ...props"
      : 'size = 24, ...props';
    return 'export function ' + pascal(icon.name) + '({ ' + params + ' }) {\n' +
      '  return (\n' +
      '    <svg\n' +
      '      xmlns="http://www.w3.org/2000/svg"\n' +
      '      width={size}\n' +
      '      height={size}\n' +
      '      viewBox="0 0 24 24"\n' +
      '      fill="none"\n' +
      '      stroke="currentColor"\n' +
      '      strokeWidth="1.75"\n' +
      '      strokeLinecap="round"\n' +
      '      strokeLinejoin="round"\n' +
      '      aria-hidden="true"\n' +
      '      {...props}\n' +
      '    >\n' +
      lines.map(function (l) { return '      ' + l; }).join('\n') + '\n' +
      '    </svg>\n' +
      '  );\n' +
      '}\n';
  }

  /* ── icon dialog ───────────────────────────────────────────── */
  var iconDialog = $('#icon-dialog');
  var iconPanel = $('.icon-dialog-panel', iconDialog);
  var iconPreview = $('#icon-preview');
  var iconGlyph = $('#icon-preview-glyph');
  var iconNameEl = $('#dlg-icon-name');
  var iconCodeEl = $('#dlg-icon-code');
  var iconCopyBtn = $('#dlg-icon-copy');
  var iconDownload = $('#dlg-icon-download');
  var iconPrevBtn = $('#dlg-icon-prev');
  var iconNextBtn = $('#dlg-icon-next');
  var iconTabs = $$('[data-icon-tab]');
  var iconDetail = { name: null, tab: 'svg', size: 128, surface: 'white', inkId: 'red', ink: '#E80032' };

  var ICON_SURFACES = [
    { id: 'night', label: 'night' },
    { id: 'paper', label: 'paper' },
    { id: 'sky', label: 'sky' },
    { id: 'white', label: 'white' }
  ];
  var ICON_INKS = [
    { id: 'paper', label: 'paper', color: '#FFFFFF' },
    { id: 'ink', label: 'ink', color: '#10252F' },
    { id: 'red', label: 'red', color: '#E80032' },
    { id: 'ocean', label: 'ocean', color: '#0071A5' }
  ];
  var ICON_SIZES = [32, 64, 96, 128];

  function pillButtons(items, attr, activeId, valueOf) {
    return items.map(function (item) {
      var value = valueOf(item);
      return '<button type="button" class="pill-toggle" ' + attr + '="' + esc(value) + '" aria-pressed="' + (String(value) === String(activeId)) + '">' + esc(item.label || value) + '</button>';
    }).join('');
  }

  var surfacePills = $('#icon-surface-pills');
  var inkPills = $('#icon-ink-pills');
  var sizePills = $('#icon-size-pills');
  if (surfacePills) surfacePills.innerHTML = pillButtons(ICON_SURFACES, 'data-icon-surface', iconDetail.surface, function (x) { return x.id; });
  if (inkPills) inkPills.innerHTML = pillButtons(ICON_INKS, 'data-icon-ink', iconDetail.inkId, function (x) { return x.id; });
  if (sizePills) sizePills.innerHTML = pillButtons(ICON_SIZES, 'data-icon-size', iconDetail.size, function (x) { return x; });

  function syncIconPills() {
    $$('[data-icon-surface]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.iconSurface === iconDetail.surface ? 'true' : 'false');
    });
    $$('[data-icon-ink]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.iconInk === iconDetail.inkId ? 'true' : 'false');
    });
    $$('[data-icon-size]').forEach(function (b) {
      b.setAttribute('aria-pressed', Number(b.dataset.iconSize) === iconDetail.size ? 'true' : 'false');
    });
  }

  function setIconInk(id) {
    var swatch = ICON_INKS.find(function (c) { return c.id === id; });
    if (!swatch) return;
    iconDetail.inkId = swatch.id;
    iconDetail.ink = swatch.color;
    iconGlyph.style.color = iconDetail.ink;
    syncIconPills();
  }
  if (surfacePills) surfacePills.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-icon-surface]');
    if (!btn) return;
    var id = btn.dataset.iconSurface;
    iconDetail.surface = id;
    iconPreview.dataset.surface = id;
    if (id === 'night' && iconDetail.inkId === 'ink') setIconInk('ocean');
    if (id !== 'night' && iconDetail.inkId === 'paper') setIconInk('ink');
    syncIconPills();
  });
  if (inkPills) inkPills.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-icon-ink]');
    if (!btn) return;
    setIconInk(btn.dataset.iconInk);
  });
  if (sizePills) sizePills.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-icon-size]');
    if (!btn) return;
    iconDetail.size = Number(btn.dataset.iconSize);
    iconGlyph.style.setProperty('--dlg-size', iconDetail.size);
    syncIconPills();
  });

  function iconCode(icon) {
    return iconDetail.tab === 'jsx' ? iconToJsx(icon) : iconSvg(icon, iconState.style);
  }

  function iconNav() {
    var inResults = iconState.results.some(function (i) { return i.name === iconDetail.name; });
    if (inResults && iconState.results.length) return iconState.results;
    return ICON_DATA.icons;
  }

  function renderIconDialog() {
    var icon = iconByName.get(iconDetail.name);
    if (!icon) return;

    iconNameEl.textContent = icon.name;

    iconPreview.dataset.surface = iconDetail.surface;
    iconGlyph.style.color = iconDetail.ink;
    iconGlyph.style.setProperty('--dlg-size', iconDetail.size);
    iconGlyph.innerHTML = iconSvg(icon, iconState.style);
    syncIconPills();

    iconTabs.forEach(function (tab) {
      var on = tab.dataset.iconTab === iconDetail.tab;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    iconCodeEl.textContent = iconCode(icon);
    setBtn(iconCopyBtn, uiIcon('copy') + '<span>copy ' + iconDetail.tab + '</span>');
    var activeDir = hasStyle(icon, iconState.style) ? styleDir(iconState.style) : styleDir(DEFAULT_STYLE_ID);
    iconDownload.href = asset(activeDir + '/' + icon.name + '.svg');
    iconDownload.setAttribute('download', icon.name + '.svg');

    var nav = iconNav();
    var idx = nav.findIndex(function (i) { return i.name === icon.name; });
    var prev = nav[idx - 1];
    var next = nav[idx + 1];
    setBtn(iconPrevBtn, prev ? uiIcon('arrow-left') + '<span>' + esc(prev.name) + '</span>' : uiIcon('arrow-left') + '<span>prev</span>');
    setBtn(iconNextBtn, next ? '<span>' + esc(next.name) + '</span>' + uiIcon('arrow-right') : '<span>next</span>' + uiIcon('arrow-right'));
    iconPrevBtn.disabled = !prev;
    iconNextBtn.disabled = !next;
    iconPrevBtn.dataset.step = prev ? '-1' : '';
    iconNextBtn.dataset.step = next ? '1' : '';
  }

  function openIconDialog(name) {
    if (!iconByName.has(name)) return;
    iconDetail.name = name;
    if (!iconDialog.open) {
      iconDialog.showModal();
      syncModal();
    }
    renderIconDialog();
  }

  iconTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      iconDetail.tab = tab.dataset.iconTab;
      renderIconDialog();
    });
  });

  function copyCurrentIconCode(btn) {
    var icon = iconByName.get(iconDetail.name);
    if (!icon) return;
    var code = iconCode(icon);
    copyText(code).then(function (ok) {
      if (ok) {
        toast('copied ' + icon.name + ' ' + iconDetail.tab);
        flashCopied(btn, 'copied');
      } else {
        toast('copy failed \u2014 select the code and copy manually');
      }
    });
  }
  iconCopyBtn.addEventListener('click', function () { copyCurrentIconCode(iconCopyBtn); });

  function stepIcon(step) {
    var nav = iconNav();
    var idx = nav.findIndex(function (i) { return i.name === iconDetail.name; });
    var target = nav[idx + step];
    if (!target) return;
    iconDetail.name = target.name;
    renderIconDialog();
    try { history.replaceState(null, '', iconHash(target.name, iconState.style)); } catch (e) {}
    if (iconPanel) iconPanel.scrollTop = 0;
  }
  iconPrevBtn.addEventListener('click', function () { stepIcon(-1); });
  iconNextBtn.addEventListener('click', function () { stepIcon(1); });

  /* ── artworks index ──────────────────────────────────────── */
  var artGrid = $('#art-grid');
  var surfaceSwitch = $('#surface-switch');
  var artSearch = $('#art-search');
  var artClear = $('#art-clear');
  var artEmpty = $('#art-empty');
  var artState = { query: '' };
  var gallerySurface = 'night';
  try {
    var storedSurface = localStorage.getItem('bomba-art-surface');
    if (['paper', 'night', 'sky'].indexOf(storedSurface) !== -1) gallerySurface = storedSurface;
  } catch (e) {}

  function filterArtworks() {
    var tokens = artState.query.toLowerCase().split(/\s+/).filter(Boolean);
    return ART_DATA.artworks.filter(function (art) {
      if (!tokens.length) return true;
      var hay = (art.title + ' ' + art.name + ' ' + art.description + ' ' + (art.tags || []).join(' ')).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function renderArtGrid() {
    if (!artGrid) return;
    artGrid.dataset.surface = gallerySurface;
    if (surfaceSwitch) {
      $$('button', surfaceSwitch).forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.surface === gallerySurface ? 'true' : 'false');
      });
    }
    var results = filterArtworks();
    artGrid.innerHTML = results.map(function (art) {
      return '<article class="art-card">' +
        '<a class="art-card-open" href="' + esc(asset('artworks/' + art.name + '/')) + '" aria-label="open artwork: ' + esc(art.title) + '">' +
          '<span class="art-stage"><span class="art-mount" aria-hidden="true">' + scopeSvgIds(art.svg, 'idx-' + art.name) + '</span></span>' +
          '<span class="art-card-meta">' +
            '<span>' +
              '<span class="art-card-title">' + esc(art.title) + '</span>' +
              '<span class="art-card-desc">' + esc(art.description) + '</span>' +
            '</span>' +
          '</span>' +
        '</a>' +
      '</article>';
    }).join('');

    if (artEmpty) {
      var none = results.length === 0;
      artEmpty.hidden = !none;
      artGrid.hidden = none;
      if (none) {
        $('#art-empty-query').textContent = artState.query ? '\u201C' + artState.query + '\u201D' : 'this search';
      }
    }
    if (artClear) artClear.hidden = !artState.query;
  }

  if (surfaceSwitch) surfaceSwitch.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-surface]');
    if (!btn) return;
    gallerySurface = btn.dataset.surface;
    renderArtGrid();
    try { localStorage.setItem('bomba-art-surface', gallerySurface); } catch (err) {}
  });

  if (artSearch) artSearch.addEventListener('input', function () {
    artState.query = artSearch.value.trim();
    renderArtGrid();
  });
  if (artSearch) artSearch.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && artSearch.value) {
      e.stopPropagation();
      artSearch.value = '';
      artState.query = '';
      renderArtGrid();
    }
  });
  if (artClear) artClear.addEventListener('click', function () {
    artSearch.value = '';
    artState.query = '';
    renderArtGrid();
    artSearch.focus();
  });
  if ($('#art-empty-reset')) $('#art-empty-reset').addEventListener('click', function () {
    artSearch.value = '';
    artState.query = '';
    renderArtGrid();
    artSearch.focus();
  });

  function copyArtworkSvg(name, btn) {
    var art = artByName.get(name);
    if (!art) return;
    copyText(art.svg).then(function (ok) {
      if (!ok) { toast('copy failed \u2014 open the artwork and copy the source'); return; }
      toast('copied ' + art.title + ' svg');
      flashCopied(btn, 'copied');
    });
  }

  /* ── artwork detail page ─────────────────────────────────── */
  var artDetailBox = $('.art-detail');
  var artPreview = $('#art-preview');
  var artMount = $('#art-preview-mount');
  var artTitleEl = $('#dlg-art-title');
  var artDescEl = $('#dlg-art-desc');
  var artCodeEl = $('#dlg-art-code');
  var artCopyBtn = $('#dlg-art-copy');
  var artDownload = $('#dlg-art-download');
  var artPrevBtn = $('#dlg-art-prev');
  var artNextBtn = $('#dlg-art-next');
  var artDetail = { name: null, surface: 'night' };

  var ART_SURFACES = [
    { id: 'night', label: 'night', color: '#0E222C' },
    { id: 'paper', label: 'paper', color: '#F1ECE2' },
    { id: 'sky', label: 'sky', color: '#D9ECF4' }
  ];
  var artSwatches = $('#art-surface-swatches');
  if (artSwatches) {
    artSwatches.innerHTML = ART_SURFACES.map(function (s) {
      return '<button type="button" class="swatch" data-art-surface="' + s.id + '" style="--sw:' + s.color + '" aria-label="' + s.label + ' surface" title="' + s.label + '" aria-pressed="' + (s.id === artDetail.surface) + '"></button>';
    }).join('');
    artSwatches.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-art-surface]');
      if (!btn) return;
      artDetail.surface = btn.dataset.artSurface;
      $$('[data-art-surface]', artSwatches).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      if (artPreview) artPreview.dataset.surface = artDetail.surface;
    });
  }

  function renderArtworkPage() {
    if (!artDetailBox) return;
    var art = artByName.get(artDetailBox.dataset.artwork);
    if (!art) return;
    artDetail.name = art.name;
    var idx = ART_DATA.artworks.indexOf(art);

    if (artTitleEl) artTitleEl.textContent = art.title;
    if (artDescEl) artDescEl.textContent = art.description;
    if (artPreview) artPreview.dataset.surface = artDetail.surface;
    if (artMount) artMount.innerHTML = scopeSvgIds(art.svg, 'page');
    if (artCodeEl) artCodeEl.textContent = art.svg;
    $$('[data-art-surface]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.artSurface === artDetail.surface ? 'true' : 'false');
    });
    if (artCopyBtn) setBtn(artCopyBtn, uiIcon('copy') + '<span>copy svg</span>');
    if (artDownload) {
      artDownload.href = asset('artworks/' + art.name + '.svg');
      artDownload.setAttribute('download', art.name + '.svg');
    }

    var prev = ART_DATA.artworks[idx - 1];
    var next = ART_DATA.artworks[idx + 1];
    if (artPrevBtn) {
      if (prev) {
        artPrevBtn.href = asset('artworks/' + prev.name + '/');
        artPrevBtn.hidden = false;
        setBtn(artPrevBtn, uiIcon('arrow-left') + '<span>' + esc(prev.title) + '</span>');
      } else {
        artPrevBtn.hidden = true;
        artPrevBtn.removeAttribute('href');
      }
    }
    if (artNextBtn) {
      if (next) {
        artNextBtn.href = asset('artworks/' + next.name + '/');
        artNextBtn.hidden = false;
        setBtn(artNextBtn, '<span>' + esc(next.title) + '</span>' + uiIcon('arrow-right'));
      } else {
        artNextBtn.hidden = true;
        artNextBtn.removeAttribute('href');
      }
    }
  }

  if (artCopyBtn) artCopyBtn.addEventListener('click', function () { copyArtworkSvg(artDetail.name, artCopyBtn); });

  /* ── dialog plumbing + hash routing ────────────────────────── */
  function syncModal() {
    root.classList.toggle('modal-open', iconDialog.open);
  }
  function clearHash() {
    if (!location.hash) return;
    try { history.replaceState(null, '', location.pathname + location.search); }
    catch (e) { try { history.replaceState(null, '', '#'); } catch (e2) {} }
  }
  function navigateTo(hash) {
    if (location.hash === hash) handleRoute();
    else location.hash = hash;
  }

  $$('.dialog').forEach(function (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      syncModal();
      if (iconDialog.open) return;
      if (location.hash.indexOf('#icon/') === 0) clearHash();
    });
  });
  $$('[data-close-dialog]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dialog = btn.closest('dialog');
      if (dialog) dialog.close();
    });
  });

  function parseHash() {
    var h = location.hash || '';
    try { h = decodeURIComponent(h); } catch (e) {}
    var m;
    if ((m = h.match(/^#icon\/([a-z0-9-]+)\/([a-z0-9-]+)$/)) && styleById.has(m[1])) return { type: 'icon', style: m[1], name: m[2] };
    if ((m = h.match(/^#icon\/([a-z0-9-]+)$/))) return { type: 'icon', name: m[1] };
    if ((m = h.match(/^#artwork\/([a-z0-9-]+)$/))) return { type: 'artwork', name: m[1] };
    return null;
  }
  function handleRoute() {
    var route = parseHash();
    if (route && route.type === 'icon' && iconByName.has(route.name)) {
      if (route.style && route.style !== iconState.style) setIconStyle(route.style, false);
      openIconDialog(route.name);
      return;
    }
    if (route && route.type === 'artwork' && artByName.has(route.name)) { location.href = asset('artworks/' + route.name + '/'); return; }
    if (iconDialog.open) iconDialog.close();
  }
  window.addEventListener('hashchange', handleRoute);

  /* ── usage section tabs + copy ─────────────────────────────── */
  var usageTabs = $$('.code-tab');
  var usagePanels = $$('[data-code-panel]');
  var usageCopyBtn = $('#usage-copy');
  var usageCurrent = 'html';
  function renderUsage() {
    if (!usageCopyBtn) return;
    usageTabs.forEach(function (t) {
      var on = t.dataset.codeTab === usageCurrent;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    usagePanels.forEach(function (p) { p.hidden = p.dataset.codePanel !== usageCurrent; });
    setBtn(usageCopyBtn, uiIcon('copy') + '<span>copy ' + usageCurrent + '</span>');
  }
  usageTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      usageCurrent = t.dataset.codeTab;
      renderUsage();
    });
  });
  if (usageCopyBtn) usageCopyBtn.addEventListener('click', function () {
    var panel = document.querySelector('[data-code-panel="' + usageCurrent + '"]');
    if (!panel) return;
    copyText(panel.textContent).then(function (ok) {
      if (ok) { toast('copied ' + usageCurrent + ' snippet'); flashCopied(usageCopyBtn, 'copied'); }
      else toast('copy failed \u2014 select the code and copy manually');
    });
  });

  var deskDock = $('.desk-dock');
  if (deskDock) deskDock.addEventListener('pointermove', function (e) {
    var control = e.target.closest('.code-tab, .code-copy');
    if (!control) return;
    var rect = control.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    control.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
    control.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
  });

  $$('[data-copy-snippet]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.snippet');
      var code = wrap ? wrap.querySelector('code') : null;
      if (!code) return;
      copyText(code.textContent.trim()).then(function (ok) {
        if (ok) { toast('copied snippet'); flashCopied(btn, 'copied'); }
        else toast('copy failed — select the code and copy manually');
      });
    });
  });

  /* framework showcase tabs (mirrors the usage desk tabs above) */
  var frameworkTabs = $$('[data-framework-tab]');
  var frameworkPanels = $$('[data-framework-panel]');
  var frameworkCurrent = 'react';
  function renderFramework() {
    frameworkTabs.forEach(function (t) {
      var on = t.dataset.frameworkTab === frameworkCurrent;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    frameworkPanels.forEach(function (p) { p.hidden = p.dataset.frameworkPanel !== frameworkCurrent; });
  }
  frameworkTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      frameworkCurrent = t.dataset.frameworkTab;
      renderFramework();
    });
  });
  if (frameworkTabs.length) renderFramework();

  var deskMini = $('#desk-mini');
  if (deskMini) deskMini.addEventListener('click', function () {
    usageCurrent = 'artwork';
    renderUsage();
  });

  // roving tabindex + arrow keys for every tablist
  $$('[role="tablist"]').forEach(function (list) {
    list.addEventListener('keydown', function (e) {
      var tabs = $$('[role="tab"]', list).filter(function (t) { return !t.disabled; });
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = i;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[n].focus();
      tabs[n].click();
    });
  });

  /* ── mobile navigation ─────────────────────────────────────── */
  var navToggle = $('#nav-toggle');
  var mainNav = $('#main-nav');
  function setNavOpen(open) {
    mainNav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    if (open) document.body.style.overflow = 'hidden';
    else if (!iconDialog.open) document.body.style.overflow = '';
  }
  function closeNav() { if (mainNav.classList.contains('open')) setNavOpen(false); }
  navToggle.addEventListener('click', function () {
    setNavOpen(!mainNav.classList.contains('open'));
  });
  mainNav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });
  document.addEventListener('click', function (e) {
    if (!mainNav.classList.contains('open')) return;
    if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) closeNav();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) closeNav();
  });

  /* ── command palette ───────────────────────────────────────── */
  var palette = $('#commandPalette');
  var paletteInput = $('#commandInput');
  var paletteList = $('#commandList');
  var paletteOpenBtn = $('#open-command');
  var paletteItems = [];
  var paletteMatches = [];
  var paletteActive = 0;
  var paletteReturnFocus = null;

  var paletteCommands = [
    { label: 'icons', kind: 'section', terms: 'icons svg grid search', href: '#icons' },
    { label: 'artworks', kind: 'section', terms: 'artworks scenes illustrations', url: asset('artworks/') },
    { label: 'usage', kind: 'section', terms: 'usage code copy install', href: '#usage' }
  ].concat(
    ICON_DATA.icons.map(function (icon) {
      return { label: icon.name, kind: 'icon', terms: icon.name + ' ' + icon.category + ' ' + catLabel(icon.category) + ' ' + (icon.tags || []).join(' '), icon: icon.name };
    }),
    ART_DATA.artworks.map(function (art) {
      return { label: art.title, kind: 'artwork', terms: art.title + ' ' + art.name + ' ' + (art.tags || []).join(' '), url: asset('artworks/' + art.name + '/') };
    })
  );

  function renderPalette() {
    var tokens = paletteInput.value.trim().toLowerCase().replace(/&/g, ' and ').split(/\s+/).filter(Boolean);
    paletteMatches = paletteCommands.filter(function (cmd) {
      var hay = (cmd.label + ' ' + cmd.kind + ' ' + cmd.terms).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    if (paletteActive >= paletteMatches.length) paletteActive = Math.max(0, paletteMatches.length - 1);
    if (!paletteMatches.length) {
      paletteList.innerHTML = '<li class="command-empty" role="presentation">no matches</li>';
      paletteInput.removeAttribute('aria-activedescendant');
      return;
    }
    paletteList.innerHTML = paletteMatches.map(function (cmd, i) {
      return '<li class="command-item' + (i === paletteActive ? ' active' : '') + '" id="command-hit-' + i + '" role="option" aria-selected="' + (i === paletteActive) + '" data-index="' + i + '">' +
        '<span class="command-label-text">' + esc(cmd.label) + '</span>' +
        '<span class="command-kind">' + esc(cmd.kind) + '</span>' +
      '</li>';
    }).join('');
    paletteInput.setAttribute('aria-activedescendant', 'command-hit-' + paletteActive);
  }

  function runPaletteCommand(cmd) {
    if (!cmd) return;
    closePalette(false);
    if (cmd.url) {
      location.href = cmd.url;
    } else if (cmd.icon) {
      var hash = iconHash(cmd.icon, iconState.style);
      if (iconGrid) navigateTo(hash);
      else location.href = asset('') + hash;
    } else if (cmd.hash) {
      if (iconGrid) navigateTo(cmd.hash);
      else location.href = asset('') + cmd.hash;
    } else if (cmd.href) {
      closeNav();
      var target = document.querySelector(cmd.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        try { history.replaceState(null, '', cmd.href); } catch (e) {}
      } else {
        location.href = asset('') + cmd.href;
      }
    }
  }

  function openPalette() {
    closeNav();
    paletteReturnFocus = document.activeElement;
    paletteInput.value = '';
    paletteActive = 0;
    palette.classList.add('open');
    palette.setAttribute('aria-hidden', 'false');
    renderPalette();
    requestAnimationFrame(function () { paletteInput.focus(); });
  }

  function closePalette(restore) {
    if (!palette.classList.contains('open')) return;
    palette.classList.remove('open');
    palette.setAttribute('aria-hidden', 'true');
    if (restore !== false && paletteReturnFocus && paletteReturnFocus.focus) paletteReturnFocus.focus();
  }

  paletteOpenBtn.addEventListener('click', openPalette);
  paletteInput.addEventListener('input', function () {
    paletteActive = 0;
    renderPalette();
  });
  paletteInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (paletteMatches.length) paletteActive = (paletteActive + 1) % paletteMatches.length;
      renderPalette();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (paletteMatches.length) paletteActive = (paletteActive - 1 + paletteMatches.length) % paletteMatches.length;
      renderPalette();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runPaletteCommand(paletteMatches[paletteActive]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  });
  paletteList.addEventListener('click', function (e) {
    var li = e.target.closest('.command-item');
    if (!li) return;
    runPaletteCommand(paletteMatches[Number(li.dataset.index)]);
  });
  paletteList.addEventListener('mousemove', function (e) {
    var li = e.target.closest('.command-item');
    if (!li) return;
    var idx = Number(li.dataset.index);
    if (idx !== paletteActive) {
      paletteActive = idx;
      renderPalette();
    }
  });
  palette.addEventListener('click', function (e) {
    if (e.target === palette) closePalette();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.classList.contains('open')) closePalette();
      else openPalette();
    } else if (e.key === 'Escape' && palette.classList.contains('open')) {
      e.preventDefault();
      closePalette();
    }
  });

  /* ── boot ──────────────────────────────────────────────────── */
  $$('[data-ui-icon]').forEach(function (el) { el.innerHTML = uiIcon(el.dataset.uiIcon); });
  $$('[data-close-dialog]').forEach(function (btn) { btn.innerHTML = uiIcon('x'); });
  if (iconClear) iconClear.innerHTML = uiIcon('x');
  if (artClear) artClear.innerHTML = uiIcon('x');
  renderThemeBtn();

  /* ── hero typewriter ───────────────────────────────────────── */
  var heroTyped = $('#hero-typed');
  if (heroTyped && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroPhrases = [
      'plain svg files, zero setup.',
      'transparent canvas, sits anywhere.',
      'tint them with currentColor.',
      'no runtime, no dependencies.'
    ];
    var phraseIdx = 0;
    var charIdx = 0;
    var deleting = false;
    var tick = function () {
      var phrase = heroPhrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        heroTyped.textContent = phrase.slice(0, charIdx);
        if (charIdx === phrase.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 48);
      } else {
        charIdx--;
        heroTyped.textContent = phrase.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % heroPhrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 24);
      }
    };
    heroTyped.textContent = '';
    setTimeout(tick, 500);
  }

  renderIcons();
  renderArtGrid();
  renderUsage();
  renderArtworkPage();
  renderIconDialog();
  handleRoute();
})();
