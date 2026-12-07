/* ISK-Learn fun engine: sounds, stars, confetti, quizzes, games. Kid-first. */
(function () {
  const LSK = 'isk1_stars_v1';
  function stars() { try { return JSON.parse(localStorage.getItem(LSK) || '{}'); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) {} }
  window.iskStars = function () { const s = stars(); return Object.keys(s).reduce((a, k) => a + (s[k] || 0), 0); };
  window.iskHasStar = function (id) { return !!stars()[id]; };
  window.iskGiveStar = function (id) {
    const s = stars(); if (s[id]) return false; s[id] = 1; save(s);
    document.querySelectorAll('[data-star="' + id + '"]').forEach(function (b) { b.classList.add('earned'); if (b.tagName === 'BUTTON' && !b.classList.contains('opt')) b.textContent = '⭐ تم!'; });
    iskConfetti(28); iskSay('أحسنت! نجمة جديدة', 'ar-EG'); iskPaintJar(); return true;
  };
  window.iskPaintJar = function () {
    const n = window.iskStars();
    document.querySelectorAll('[data-star-count]').forEach(function (e) { e.textContent = n; });
    document.querySelectorAll('[data-star-fill]').forEach(function (e) {
      e.style.width = Math.min(100, n * 4) + '%';
    });
  };
  /* speech */
  window.iskSay = function (text, lang) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'ar-EG'; u.rate = 0.82; u.pitch = 1.15;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  /* confetti */
  window.iskConfetti = function (n) {
    n = n || 30;
    const colors = ['#f59e0b', '#ec4899', '#10b981', '#3b82f6', '#a855f7', '#f43f5e'];
    for (let i = 0; i < n; i++) {
      const d = document.createElement('i');
      d.className = 'isk-confetti';
      d.style.left = (40 + Math.random() * 20) + '%';
      d.style.top = '40%';
      d.style.background = colors[i % colors.length];
      d.style.setProperty('--dx', (Math.random() * 460 - 230) + 'px');
      d.style.setProperty('--dy', (Math.random() * -260 - 60) + 'px');
      d.style.animationDelay = (Math.random() * 0.15) + 's';
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 1500);
    }
  };
  /* quiz: container with data-answer, options as buttons */
  window.iskQuiz = function (rootSel) {
    document.querySelectorAll(rootSel + ' .qz').forEach(function (q) {
      const ans = q.dataset.answer;
      q.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.dataset.done) return;
          const ok = b.dataset.v === ans;
          b.classList.add(ok ? 'ok' : 'no');
          if (ok) {
            q.dataset.done = '1';
            q.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
            iskConfetti(18); iskSay('صح! برافو', 'ar-EG');
            if (q.dataset.star) iskGiveStar(q.dataset.star);
            const fb = q.querySelector('.fb'); if (fb) { fb.textContent = '✅ إجابة صحيحة!'; fb.className = 'fb show ok'; }
          } else {
            iskSay('حاول تاني', 'ar-EG');
            const fb = q.querySelector('.fb'); if (fb) { fb.textContent = '❌ جرّب كمان مرة'; fb.className = 'fb show no'; }
            setTimeout(function () { b.classList.remove('no'); }, 700);
          }
        });
      });
    });
  };
  /* counting game: data-count target, tap items */
  window.iskCountGame = function (rootSel) {
    document.querySelectorAll(rootSel + ' .cgame').forEach(function (g) {
      const target = parseInt(g.dataset.count, 10);
      const box = g.querySelector('.citems');
      const out = g.querySelector('.cnum');
      let n = 0;
      box.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.dataset.on) return;
          b.dataset.on = '1'; b.classList.add('tapped'); n++;
          if (out) out.textContent = n;
          iskSay(String(n), 'ar-EG');
          if (n === target) { iskConfetti(24); iskSay('ممتاز! ' + n, 'ar-EG'); if (g.dataset.star) iskGiveStar(g.dataset.star); }
        });
      });
    });
  };
  /* match game: pairs of buttons, data-pair */
  window.iskMatch = function (rootSel) {
    document.querySelectorAll(rootSel + ' .match').forEach(function (m) {
      let first = null, locked = false;
      m.querySelectorAll('.mcard').forEach(function (c) {
        c.addEventListener('click', function () {
          if (locked || c.classList.contains('done')) return;
          c.classList.add('flip'); iskSay(c.dataset.say || c.textContent.trim(), c.dataset.lang || 'ar-EG');
          if (!first) { first = c; return; }
          if (first === c) { c.classList.remove('flip'); first = null; return; }
          if (first.dataset.pair === c.dataset.pair) {
            first.classList.add('done'); c.classList.add('done');
            iskConfetti(14); first = null;
            if (m.querySelectorAll('.done').length === m.querySelectorAll('.mcard').length) {
              iskGiveStar(m.dataset.star || 'match'); iskSay('كملت اللعبة!', 'ar-EG');
            }
          } else {
            locked = true;
            setTimeout(function () { first.classList.remove('flip'); c.classList.remove('flip'); first = null; locked = false; }, 750);
          }
        });
      });
    });
  };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-say]').forEach(function (e) {
      e.addEventListener('click', function (ev) {
        ev.preventDefault();
        iskSay(e.dataset.say, e.dataset.lang || 'ar-EG');
        e.classList.add('said'); setTimeout(function () { e.classList.remove('said'); }, 600);
      });
    });
    iskQuiz('body'); iskCountGame('body'); iskMatch('body'); iskPaintJar();
    document.querySelectorAll('[data-star]').forEach(function (b) {
      if (b.tagName === 'BUTTON' && !b.dataset.noauto) {
        b.addEventListener('click', function () { iskGiveStar(b.dataset.star); });
      }
      if (iskHasStar(b.dataset.star)) { b.classList.add('earned'); if (b.tagName === 'BUTTON' && !b.classList.contains('opt')) b.textContent = '⭐ تم!'; }
    });
  });
})();
