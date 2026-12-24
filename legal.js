// The same small script on every legal page: one language at a time, a list of
// the sections, and links that keep the language. #he, #ar and #en open a
// language; #he-cancel opens it at that section (the app and vezgo.app use these).
(function () {
  var d = document, LANGS = ['he', 'ar', 'en'];
  var T = {
    he: { dir: 'rtl', privacy: 'מדיניות פרטיות', terms: 'תנאי שימוש', accessibility: 'הצהרת נגישות', cancel: 'ביטול הזמנה', site: 'לאתר Vezgo', toc: 'מה יש בדף', rights: 'כל הזכויות שמורות.', pick: 'שפה', skip: 'דילוג לתוכן' },
    ar: { dir: 'rtl', privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام', accessibility: 'سهولة الاستخدام', cancel: 'إلغاء طلب', site: 'إلى موقع Vezgo', toc: 'محتويات الصفحة', rights: 'جميع الحقوق محفوظة.', pick: 'اللغة', skip: 'انتقل إلى المحتوى' },
    en: { dir: 'ltr', privacy: 'Privacy policy', terms: 'Terms of service', accessibility: 'Accessibility', cancel: 'Cancel an order', site: 'Vezgo website', toc: 'On this page', rights: 'All rights reserved.', pick: 'Language', skip: 'Skip to the content' }
  };
  function each(q, f) { Array.prototype.forEach.call(d.querySelectorAll(q), f); }
  function saved() { try { return localStorage.getItem('vezgo_lang'); } catch (e) { return null; } }
  function wanted() {
    var h = /^#(he|ar|en)(?:-([a-z0-9-]+))?$/.exec(location.hash || ''); if (h) return [h[1], h[2] ? h[0].slice(1) : null];
    var q = /[?&]l(?:ang)?=(he|ar|en)\b/.exec(location.search || ''); if (q) return [q[1], null];
    var s = saved(); if (LANGS.indexOf(s) >= 0) return [s, null];
    var n = (navigator.languages || [navigator.language || '']).map(function (x) { return String(x).slice(0, 2).toLowerCase().replace('iw', 'he'); });
    for (var i = 0; i < n.length; i++) if (LANGS.indexOf(n[i]) >= 0) return [n[i], null];
    return ['he', null];
  }
  // A list of the sections on top of every language, and an address for each one.
  each('section[lang]', function (s) {
    var l = s.lang, h = s.querySelectorAll('h2'); if (h.length < 6) return;
    var box = d.createElement('details'), sum = d.createElement('summary'), ul = d.createElement('ul');
    box.className = 'toc'; sum.textContent = T[l].toc; box.appendChild(sum);
    Array.prototype.forEach.call(h, function (x, i) {
      if (!x.id) x.id = l + '-' + (i + 1);
      var li = d.createElement('li'), a = d.createElement('a'); a.href = '#' + x.id; a.textContent = x.textContent; li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul); var after = s.querySelector('.updated'); after.parentNode.insertBefore(box, after.nextSibling);
  });
  function show(l, at) {
    var t = T[l];
    each('section[lang]', function (s) { s.classList.toggle('active', s.lang === l); });
    each('.tabs button', function (b) { b.setAttribute('aria-pressed', String(b.lang === l)); });
    d.documentElement.lang = l; d.documentElement.dir = t.dir;
    each('[data-t]', function (x) { x.textContent = t[x.getAttribute('data-t')]; });
    each('[data-label]', function (x) { x.setAttribute('aria-label', t[x.getAttribute('data-label')]); });
    each('a[data-go]', function (a) { a.href = a.getAttribute('data-go') + '#' + l; });
    each('a[data-site]', function (a) { a.href = a.getAttribute('data-site') + l; });
    var h = d.querySelector('section.active h1'); if (h) d.title = h.textContent + ' | Vezgo';
    var x = at && d.getElementById(at); if (x) setTimeout(function () { x.scrollIntoView(); }, 0);
  }
  each('.tabs button', function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('vezgo_lang', b.lang); } catch (e) { /* not kept, that is all */ }
      if (history.replaceState) history.replaceState(null, '', '#' + b.lang);
      show(b.lang, null);
    });
  });
  function go() { var w = wanted(); show(w[0], w[1]); }
  window.addEventListener('hashchange', go); go();
})();
