/* bomba icons — showcase site interactions (no dependencies) */
(function () {
  'use strict';

  var ICON_DATA = window.BOMBA_ICONS || { categories: [], icons: [] };
  var ART_DATA = window.BOMBA_ARTWORKS || { artworks: [] };
  var BASE = window.BOMBA_BASE || '/';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function asset(path) { return BASE + path; }

  var root = document.documentElement;
  var iconByName = new Map(ICON_DATA.icons.map(function (i) { return [i.name, i]; }));
  var artByName = new Map(ART_DATA.artworks.map(function (a) { return [a.name, a]; }));
  var categoryById = new Map(ICON_DATA.categories.map(function (c) { return [c.id, c]; }));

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
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0f0f11' : '#ffffff');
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
  var iconChips = $('#icon-chips');
  var iconSearch = $('#icon-search');
  var iconClear = $('#icon-clear');
  var iconEmpty = $('#icon-empty');
  var iconCount = $('#icon-count');
  var sizeControl = $('#size-control');
  var iconState = { query: '', category: 'all', size: 24, results: [] };

  var chipsHtml = '<button type="button" class="chip" data-category="all" aria-pressed="true">all</button>';
  ICON_DATA.categories.forEach(function (cat) {
    chipsHtml += '<button type="button" class="chip" data-category="' + esc(cat.id) + '" aria-pressed="false">' + esc(cat.label) + '</button>';
  });
  iconChips.innerHTML = chipsHtml;

  function filterIcons() {
    var tokens = iconState.query.toLowerCase().split(/\s+/).filter(Boolean);
    return ICON_DATA.icons.filter(function (icon) {
      if (iconState.category !== 'all' && icon.category !== iconState.category) return false;
      if (!tokens.length) return true;
      var hay = (icon.name + ' ' + icon.category + ' ' + catLabel(icon.category) + ' ' + (icon.tags || []).join(' ')).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function syncIconChips() {
    $$('.chip', iconChips).forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.category === iconState.category ? 'true' : 'false');
    });
  }

  function renderIcons() {
    var results = filterIcons();
    iconState.results = results;
    iconGrid.style.setProperty('--icon-size', iconState.size + 'px');
    iconGrid.innerHTML = results.map(function (icon) {
      return '<article class="icon-card" data-name="' + esc(icon.name) + '">' +
        '<button class="icon-card-main" type="button" data-open-icon="' + esc(icon.name) + '" aria-label="inspect ' + esc(icon.name) + ' icon">' +
          '<span class="icon-card-glyph" aria-hidden="true">' + icon.svg + '</span>' +
          '<span class="icon-card-name">' + esc(icon.name) + '</span>' +
        '</button>' +
        '<button class="icon-card-copy" type="button" data-copy-icon="' + esc(icon.name) + '" aria-label="copy ' + esc(icon.name) + ' svg" title="copy svg">' + uiIcon('copy') + '</button>' +
      '</article>';
    }).join('');

    var total = ICON_DATA.icons.length;
    iconCount.textContent = results.length === total ? 'showing all ' + total : 'showing ' + results.length + ' of ' + total;
    var none = results.length === 0;
    iconEmpty.hidden = !none;
    iconGrid.hidden = none;
    if (none) {
      $('#icon-empty-query').textContent = iconState.query ? '\u201C' + iconState.query + '\u201D' : 'these filters';
    }
    iconClear.hidden = !iconState.query;
    syncIconChips();
    if (iconDialog.open && iconDetail.name) renderIconDialog();
  }

  iconSearch.addEventListener('input', function () {
    iconState.query = iconSearch.value.trim();
    renderIcons();
  });
  iconSearch.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && iconSearch.value) {
      e.stopPropagation();
      iconSearch.value = '';
      iconState.query = '';
      renderIcons();
    }
  });
  iconClear.addEventListener('click', function () {
    iconSearch.value = '';
    iconState.query = '';
    renderIcons();
    iconSearch.focus();
  });
  $('#icon-empty-reset').addEventListener('click', function () {
    iconSearch.value = '';
    iconState.query = '';
    iconState.category = 'all';
    renderIcons();
    iconSearch.focus();
  });
  iconChips.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-category]');
    if (!btn) return;
    iconState.category = btn.dataset.category;
    renderIcons();
  });
  sizeControl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-size]');
    if (!btn) return;
    iconState.size = Number(btn.dataset.size);
    $$('button', sizeControl).forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    iconGrid.style.setProperty('--icon-size', iconState.size + 'px');
  });

  iconGrid.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-open-icon]');
    if (openBtn) { navigateTo('#icon/' + openBtn.dataset.openIcon); return; }
    var copyBtn = e.target.closest('[data-copy-icon]');
    if (copyBtn) copyQuickIcon(copyBtn.dataset.copyIcon, copyBtn);
  });

  function copyQuickIcon(name, btn) {
    var icon = iconByName.get(name);
    if (!icon) return;
    copyText(icon.svg).then(function (ok) {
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
    e.preventDefault();
    iconSearch.focus();
    iconSearch.select();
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
  function iconToJsx(icon) {
    var innerMatch = icon.svg.match(/^<svg\b[^>]*>([\s\S]*)<\/svg>$/);
    var inner = innerMatch ? innerMatch[1].trim() : '';
    var tags = inner.match(/<[^>]+>/g) || [];
    var lines = tags.map(function (tag) {
      var m = tag.match(/^<([a-zA-Z]+)\b([^>]*?)\/?>$/);
      if (!m) return tag;
      var attrs = '';
      m[2].trim().replace(/([a-zA-Z:-]+)="([^"]*)"/g, function (mm, k, v) {
        attrs += ' ' + (ATTR_MAP[k] || k) + '="' + v + '"';
        return '';
      });
      return '<' + m[1] + attrs + ' />';
    });
    return 'export function ' + pascal(icon.name) + '({ size = 24, ...props }) {\n' +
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
  var iconPreview = $('#icon-preview');
  var iconGlyph = $('#icon-preview-glyph');
  var iconSizeRange = $('#icon-size-range');
  var iconSizeValue = $('#icon-size-value');
  var iconCrumb = $('#dlg-icon-crumb');
  var iconCat = $('#dlg-icon-category');
  var iconNameEl = $('#dlg-icon-name');
  var iconTags = $('#dlg-icon-tags');
  var iconCodeEl = $('#dlg-icon-code');
  var iconCopyBtn = $('#dlg-icon-copy');
  var iconCodeCopyBtn = $('#dlg-icon-code-copy');
  var iconDownload = $('#dlg-icon-download');
  var iconPrevBtn = $('#dlg-icon-prev');
  var iconNextBtn = $('#dlg-icon-next');
  var iconCountEl = $('#dlg-icon-count');
  var iconTabs = $$('[data-icon-tab]');
  var iconDetail = { name: null, tab: 'svg', size: 88, surface: 'night', inkId: 'paper', ink: '#F4F1EA' };

  var ICON_SURFACES = [
    { id: 'night', label: 'night', color: '#0E222C' },
    { id: 'paper', label: 'paper', color: '#F1ECE2' },
    { id: 'white', label: 'white', color: '#FFFFFF' },
    { id: 'sky', label: 'sky', color: '#D9ECF4' },
    { id: 'ink', label: 'ink', color: '#0D1F28' },
    { id: 'orange', label: 'orange', color: '#F47D41' }
  ];
  var ICON_INKS = [
    { id: 'paper', label: 'paper', color: '#F4F1EA' },
    { id: 'ink', label: 'ink', color: '#10252F' },
    { id: 'navy', label: 'navy', color: '#07465F' },
    { id: 'ocean', label: 'ocean', color: '#0071A5' },
    { id: 'orange', label: 'orange', color: '#F47D41' },
    { id: 'yellow', label: 'yellow', color: '#F1C74F' }
  ];

  $('#icon-surface-swatches').innerHTML = ICON_SURFACES.map(function (s) {
    return '<button type="button" class="swatch" data-icon-surface="' + s.id + '" style="--sw:' + s.color + '" aria-label="' + s.label + ' surface" title="' + s.label + '" aria-pressed="' + (s.id === iconDetail.surface) + '"></button>';
  }).join('');
  function renderIconSwatchState() {
    $$('[data-icon-surface]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.iconSurface === iconDetail.surface ? 'true' : 'false');
    });
    $$('[data-icon-ink]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.iconInk === iconDetail.inkId ? 'true' : 'false');
    });
  }
  $('#icon-color-swatches').innerHTML = ICON_INKS.map(function (c) {
    return '<button type="button" class="swatch" data-icon-ink="' + c.id + '" style="--sw:' + c.color + '" aria-label="' + c.label + ' ink" title="' + c.label + '" aria-pressed="' + (c.id === iconDetail.inkId) + '"></button>';
  }).join('');

  function setIconInk(id) {
    var swatch = ICON_INKS.find(function (c) { return c.id === id; });
    if (!swatch) return;
    iconDetail.inkId = swatch.id;
    iconDetail.ink = swatch.color;
    iconGlyph.style.color = iconDetail.ink;
    renderIconSwatchState();
  }
  $('#icon-surface-swatches').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-icon-surface]');
    if (!btn) return;
    var id = btn.dataset.iconSurface;
    iconDetail.surface = id;
    iconPreview.dataset.surface = id;
    if ((id === 'night' || id === 'ink') && iconDetail.inkId === 'ink') setIconInk('paper');
    if ((id === 'paper' || id === 'white' || id === 'sky' || id === 'orange') && iconDetail.inkId === 'paper') setIconInk('ink');
    renderIconSwatchState();
  });
  $('#icon-color-swatches').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-icon-ink]');
    if (!btn) return;
    setIconInk(btn.dataset.iconInk);
  });

  iconSizeRange.addEventListener('input', function () {
    iconDetail.size = Number(iconSizeRange.value);
    iconSizeValue.textContent = iconDetail.size;
    iconGlyph.style.setProperty('--glyph-size', iconDetail.size + 'px');
  });

  function iconCode(icon) {
    return iconDetail.tab === 'jsx' ? iconToJsx(icon) : icon.svg;
  }

  function iconNav() {
    var inResults = iconState.results.some(function (i) { return i.name === iconDetail.name; });
    if (inResults && iconState.results.length) return iconState.results;
    return ICON_DATA.icons;
  }

  function renderIconDialog() {
    var icon = iconByName.get(iconDetail.name);
    if (!icon) return;

    iconCrumb.textContent = icon.name;
    iconCat.textContent = catLabel(icon.category) + ' \u00B7 ' + ICON_DATA.grid + 'px grid \u00B7 ' + ICON_DATA.stroke + ' stroke';
    iconNameEl.textContent = icon.name;
    iconTags.textContent = (icon.tags || []).length ? icon.tags.join(' \u00B7 ') : catLabel(icon.category);

    iconPreview.dataset.surface = iconDetail.surface;
    iconGlyph.style.color = iconDetail.ink;
    iconGlyph.style.setProperty('--glyph-size', iconDetail.size + 'px');
    iconGlyph.innerHTML = icon.svg;
    iconSizeRange.value = iconDetail.size;
    iconSizeValue.textContent = iconDetail.size;

    iconTabs.forEach(function (tab) {
      var on = tab.dataset.iconTab === iconDetail.tab;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    iconCodeEl.textContent = iconCode(icon);
    setBtn(iconCopyBtn, uiIcon('copy') + '<span>copy ' + iconDetail.tab + '</span>');
    setBtn(iconCodeCopyBtn, uiIcon('copy') + '<span>copy</span>');
    iconDownload.href = asset('icons/' + icon.name + '.svg');
    iconDownload.setAttribute('download', icon.name + '.svg');

    var nav = iconNav();
    var idx = nav.findIndex(function (i) { return i.name === icon.name; });
    iconCountEl.textContent = pad(idx + 1) + ' / ' + pad(nav.length);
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
      if (artDialog.open) artDialog.close();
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
  iconCodeCopyBtn.addEventListener('click', function () { copyCurrentIconCode(iconCodeCopyBtn); });

  function stepIcon(step) {
    var nav = iconNav();
    var idx = nav.findIndex(function (i) { return i.name === iconDetail.name; });
    var target = nav[idx + step];
    if (!target) return;
    iconDetail.name = target.name;
    renderIconDialog();
    try { history.replaceState(null, '', '#icon/' + target.name); } catch (e) {}
    iconDialog.scrollTop = 0;
    var grid = $('.dlg-grid', iconDialog);
    if (grid) grid.scrollTop = 0;
  }
  iconPrevBtn.addEventListener('click', function () { stepIcon(-1); });
  iconNextBtn.addEventListener('click', function () { stepIcon(1); });

  /* ── artworks ──────────────────────────────────────────────── */
  var artGrid = $('#art-grid');
  var surfaceSwitch = $('#surface-switch');
  var gallerySurface = 'night';
  try {
    var storedSurface = localStorage.getItem('bomba-art-surface');
    if (['paper', 'night', 'sky'].indexOf(storedSurface) !== -1) gallerySurface = storedSurface;
  } catch (e) {}

  function renderArtGrid() {
    artGrid.dataset.surface = gallerySurface;
    $$('button', surfaceSwitch).forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.surface === gallerySurface ? 'true' : 'false');
    });
    artGrid.innerHTML = ART_DATA.artworks.map(function (art) {
      return '<article class="art-card">' +
        '<button class="art-card-open" type="button" data-open-art="' + esc(art.name) + '" aria-label="inspect artwork: ' + esc(art.title) + '">' +
          '<span class="art-stage"><span class="art-mount" aria-hidden="true">' + art.svg + '</span></span>' +
          '<span class="art-card-meta">' +
            '<span>' +
              '<span class="art-card-index">' + esc(art.index) + '</span>' +
              '<span class="art-card-title">' + esc(art.title) + '</span>' +
              '<span class="art-card-desc">' + esc(art.description) + '</span>' +
            '</span>' +
            '<span class="art-card-arrow" aria-hidden="true">' + uiIcon('arrow-up-right') + '</span>' +
          '</span>' +
        '</button>' +
        '<footer class="art-card-foot">' +
          '<span class="art-card-tags" title="' + esc((art.tags || []).join(' \u00B7 ')) + '">' + esc((art.tags || []).join(' \u00B7 ')) + '</span>' +
          '<button class="art-card-copy" type="button" data-copy-art="' + esc(art.name) + '" aria-label="copy ' + esc(art.title) + ' svg">' + uiIcon('copy') + '<span>copy</span></button>' +
        '</footer>' +
      '</article>';
    }).join('');
  }

  surfaceSwitch.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-surface]');
    if (!btn) return;
    gallerySurface = btn.dataset.surface;
    artGrid.dataset.surface = gallerySurface;
    $$('button', surfaceSwitch).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    try { localStorage.setItem('bomba-art-surface', gallerySurface); } catch (err) {}
  });

  function copyArtworkSvg(name, btn, isDialog) {
    var art = artByName.get(name);
    if (!art) return;
    copyText(art.svg).then(function (ok) {
      if (!ok) { toast('copy failed \u2014 open the artwork and copy the source'); return; }
      toast('copied ' + art.title + ' svg');
      if (isDialog) flashCopied(btn, 'copied');
      else if (btn) flashIconOnly(btn);
    });
  }

  artGrid.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-open-art]');
    if (openBtn) { navigateTo('#artwork/' + openBtn.dataset.openArt); return; }
    var copyBtn = e.target.closest('[data-copy-art]');
    if (copyBtn) copyArtworkSvg(copyBtn.dataset.copyArt, copyBtn, false);
  });

  /* ── artwork dialog ────────────────────────────────────────── */
  var artDialog = $('#art-dialog');
  var artPreview = $('#art-preview');
  var artMount = $('#art-preview-mount');
  var artCrumb = $('#dlg-art-crumb');
  var artIndexEl = $('#dlg-art-index');
  var artTitleEl = $('#dlg-art-title');
  var artDescEl = $('#dlg-art-desc');
  var artTagsEl = $('#dlg-art-tags');
  var artCodeEl = $('#dlg-art-code');
  var artCopyBtn = $('#dlg-art-copy');
  var artDownload = $('#dlg-art-download');
  var artPrevBtn = $('#dlg-art-prev');
  var artNextBtn = $('#dlg-art-next');
  var artCountEl = $('#dlg-art-count');
  var artDetail = { name: null, surface: 'night' };

  var ART_SURFACES = [
    { id: 'night', label: 'night', color: '#0E222C' },
    { id: 'paper', label: 'paper', color: '#F1ECE2' },
    { id: 'sky', label: 'sky', color: '#D9ECF4' }
  ];
  $('#art-surface-swatches').innerHTML = ART_SURFACES.map(function (s) {
    return '<button type="button" class="swatch" data-art-surface="' + s.id + '" style="--sw:' + s.color + '" aria-label="' + s.label + ' surface" title="' + s.label + '" aria-pressed="' + (s.id === artDetail.surface) + '"></button>';
  }).join('');
  $('#art-surface-swatches').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-art-surface]');
    if (!btn) return;
    artDetail.surface = btn.dataset.artSurface;
    $$('[data-art-surface]', this).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    artPreview.dataset.surface = artDetail.surface;
  });

  function renderArtDialog() {
    var art = artByName.get(artDetail.name);
    if (!art) return;
    var idx = ART_DATA.artworks.indexOf(art);
    var total = ART_DATA.artworks.length;

    artCrumb.textContent = art.index;
    artIndexEl.textContent = 'artwork ' + art.index + ' / ' + pad(total);
    artTitleEl.textContent = art.title;
    artDescEl.textContent = art.description;
    artTagsEl.textContent = (art.tags || []).join(' \u00B7 ');

    artPreview.dataset.surface = artDetail.surface;
    if (artMount.dataset.art !== art.name) {
      artMount.dataset.art = art.name;
      artMount.innerHTML = scopeSvgIds(art.svg, 'dlg');
      artCodeEl.textContent = art.svg;
    }
    $$('[data-art-surface]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.artSurface === artDetail.surface ? 'true' : 'false');
    });
    setBtn(artCopyBtn, uiIcon('copy') + '<span>copy svg</span>');
    artDownload.href = asset('artworks/' + art.name + '.svg');
    artDownload.setAttribute('download', art.name + '.svg');

    artCountEl.textContent = pad(idx + 1) + ' / ' + pad(total);
    var prev = ART_DATA.artworks[idx - 1];
    var next = ART_DATA.artworks[idx + 1];
    setBtn(artPrevBtn, prev ? uiIcon('arrow-left') + '<span>' + esc(prev.title) + '</span>' : uiIcon('arrow-left') + '<span>prev</span>');
    setBtn(artNextBtn, next ? '<span>' + esc(next.title) + '</span>' + uiIcon('arrow-right') : '<span>next</span>' + uiIcon('arrow-right'));
    artPrevBtn.disabled = !prev;
    artNextBtn.disabled = !next;
  }

  function openArtDialog(name) {
    if (!artByName.has(name)) return;
    artDetail.name = name;
    if (!artDialog.open) {
      if (iconDialog.open) iconDialog.close();
      artDialog.showModal();
      syncModal();
    }
    renderArtDialog();
  }

  function stepArt(step) {
    var idx = ART_DATA.artworks.findIndex(function (a) { return a.name === artDetail.name; });
    var target = ART_DATA.artworks[idx + step];
    if (!target) return;
    artDetail.name = target.name;
    // close the source details when moving on
    var details = $('.dlg-source', artDialog);
    if (details) details.open = false;
    renderArtDialog();
    try { history.replaceState(null, '', '#artwork/' + target.name); } catch (e) {}
    var grid = $('.dlg-grid', artDialog);
    if (grid) grid.scrollTop = 0;
  }
  artCopyBtn.addEventListener('click', function () { copyArtworkSvg(artDetail.name, artCopyBtn, true); });
  artPrevBtn.addEventListener('click', function () { stepArt(-1); });
  artNextBtn.addEventListener('click', function () { stepArt(1); });

  /* ── dialog plumbing + hash routing ────────────────────────── */
  function syncModal() {
    root.classList.toggle('modal-open', iconDialog.open || artDialog.open);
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
      if (iconDialog.open || artDialog.open) return;
      if (location.hash.indexOf('#icon/') === 0 || location.hash.indexOf('#artwork/') === 0) clearHash();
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
    if ((m = h.match(/^#icon\/([a-z0-9-]+)$/))) return { type: 'icon', name: m[1] };
    if ((m = h.match(/^#artwork\/([a-z0-9-]+)$/))) return { type: 'artwork', name: m[1] };
    return null;
  }
  function handleRoute() {
    var route = parseHash();
    if (route && route.type === 'icon' && iconByName.has(route.name)) { openIconDialog(route.name); return; }
    if (route && route.type === 'artwork' && artByName.has(route.name)) { openArtDialog(route.name); return; }
    if (iconDialog.open) iconDialog.close();
    if (artDialog.open) artDialog.close();
  }
  window.addEventListener('hashchange', handleRoute);

  /* ── usage section tabs + copy ─────────────────────────────── */
  var usageTabs = $$('.code-tab');
  var usagePanels = $$('[data-code-panel]');
  var usageCopyBtn = $('#usage-copy');
  var usageCurrent = 'html';
  function renderUsage() {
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
  usageCopyBtn.addEventListener('click', function () {
    var panel = document.querySelector('[data-code-panel="' + usageCurrent + '"]');
    if (!panel) return;
    copyText(panel.textContent).then(function (ok) {
      if (ok) { toast('copied ' + usageCurrent + ' snippet'); flashCopied(usageCopyBtn, 'copied'); }
      else toast('copy failed \u2014 select the code and copy manually');
    });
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
    else if (!iconDialog.open && !artDialog.open) document.body.style.overflow = '';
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
    { label: 'artworks', kind: 'section', terms: 'artworks scenes illustrations', href: '#artworks' },
    { label: 'usage', kind: 'section', terms: 'usage code copy install', href: '#usage' }
  ].concat(
    ICON_DATA.icons.map(function (icon) {
      return { label: icon.name, kind: 'icon', terms: icon.name + ' ' + icon.category + ' ' + catLabel(icon.category) + ' ' + (icon.tags || []).join(' '), hash: '#icon/' + icon.name };
    }),
    ART_DATA.artworks.map(function (art) {
      return { label: art.title, kind: 'artwork', terms: art.title + ' ' + art.name + ' ' + (art.tags || []).join(' '), hash: '#artwork/' + art.name };
    })
  );

  function renderPalette() {
    var tokens = paletteInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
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
    if (cmd.href) {
      closeNav();
      var target = document.querySelector(cmd.href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', cmd.href); } catch (e) {}
    } else if (cmd.hash) {
      navigateTo(cmd.hash);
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
  iconClear.innerHTML = uiIcon('x');
  renderThemeBtn();

  // hero artwork (ids scoped so they never collide with the gallery copies)
  var featured = artByName.get('analytics-desk') || ART_DATA.artworks[0];
  var heroMount = $('#hero-art');
  if (featured && heroMount) heroMount.innerHTML = scopeSvgIds(featured.svg, 'hero');

  renderIcons();
  renderArtGrid();
  renderUsage();
  renderArtDialog();
  renderIconDialog();
  handleRoute();
})();
