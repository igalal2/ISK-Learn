/* ISK-Learn: one consistent way back, on every page.
   Links are built from this script's own URL, so they work from the site root
   and from any subfolder without guessing the depth. */
(function () {
  var script = document.currentScript;
  if (!script) {
    var tags = document.getElementsByTagName('script');
    for (var i = 0; i < tags.length; i++) {
      if (tags[i].src && /isk-nav\.js/.test(tags[i].src)) { script = tags[i]; break; }
    }
  }
  var base = (script && script.src) ? script.src : location.href;
  base = base.replace(/[^\/]*$/, '');

  var basePath = base.replace(/^https?:\/\/[^\/]+/i, '');
  var rel = location.pathname.indexOf(basePath) === 0
    ? location.pathname.slice(basePath.length)
    : location.pathname;
  var segs = rel.split('/').filter(Boolean);
  var file = segs.length ? decodeURIComponent(segs[segs.length - 1]) : 'index.html';
  var folder = segs.length > 1 ? decodeURIComponent(segs[segs.length - 2]) : '';

  var key = file + ' ' + folder;
  var portal = null, label = '';
  if (/KG2|رياض_الأطفال|kg2/i.test(key)) { portal = 'بوابة_رياض_الأطفال_KG2.html'; label = 'KG2'; }
  else if (/الأول/.test(key)) { portal = 'بوابة_الصف_الأول_الابتدائي.html'; label = 'الأول'; }
  else if (/الثاني/.test(key)) { portal = 'بوابة_الصف_الثاني_الابتدائي.html'; label = 'الثاني'; }
  else if (/الرابع/.test(key)) { portal = 'بوابة_الصف_الرابع_الابتدائي.html'; label = 'الرابع'; }

  var bar = document.createElement('div');
  bar.setAttribute('dir', 'rtl');
  bar.style.cssText = 'position:fixed;bottom:0;right:0;left:0;z-index:9999;display:flex;justify-content:center;gap:10px;padding:8px 12px;background:rgba(255,255,255,.96);border-top:2px solid #e2e8f0;box-shadow:0 -4px 16px rgba(15,23,42,.08);font-family:Cairo,system-ui,sans-serif;';

  function btn(href, text, bg, fg) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.style.cssText = 'text-decoration:none;font-weight:800;font-size:15px;padding:9px 16px;border-radius:999px;background:' + bg + ';color:' + fg + ';white-space:nowrap;';
    return a;
  }

  bar.appendChild(btn(base + 'index.html', '🏠 الرئيسية', '#0f172a', '#fff'));
  if (portal && !/^index\.html$/.test(file)) {
    bar.appendChild(btn(base + portal, '🚪 بوابة ' + label, '#e0f2fe', '#075985'));
  }
  var top = btn('#', '⬆️ فوق', '#f1f5f9', '#334155');
  top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  bar.appendChild(top);

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(bar);
    document.body.style.paddingBottom = '72px';
  });
})();
