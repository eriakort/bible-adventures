/* Game engine: story menu, scene flow, verses, tasks, questions, language switch. */
{
const B = window.BA;
const $ = (s) => document.querySelector(s);
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

let lang = store.get('bg-lang') || 'en';
let story = null, idx = 0, st = [], raf = 0, data = {};

const UI = {
  en: { title: 'Bible Adventures', tag: 'Play the stories, read the verses', choose: 'Choose a story', menu: '← All stories', next: 'Next', back: 'Back', again: 'Back to the stories', read: 'Read aloud', q: 'Question', memory: 'Memory verse: pick the missing word',
        right: ['Well done!', 'Great reading!', 'That’s right!', 'Excellent!'], wrong: 'Not quite. Read the verse again and try once more!',
        stars: (n, m) => `You earned ${n} of ${m} stars!`, best: (n, m) => `Best: ${n} of ${m} stars`, scenes: (n) => `${n} scenes`,
        noVoice: 'Read-aloud isn’t available on this device.', notes: 'Notes for parents',
        foot: 'English verses: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Italian verses: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. For personal family use.' },
  it: { title: 'Avventure nella Bibbia', tag: 'Gioca le storie, leggi i versetti', choose: 'Scegli una storia', menu: '← Tutte le storie', next: 'Avanti', back: 'Indietro', again: 'Torna alle storie', read: 'Leggi ad alta voce', q: 'Domanda', memory: 'Versetto da ricordare: scegli la parola mancante',
        right: ['Bravo!', 'Ottima lettura!', 'Esatto!', 'Eccellente!'], wrong: 'Non proprio. Rileggi il versetto e riprova!',
        stars: (n, m) => `Hai guadagnato ${n} stelle su ${m}!`, best: (n, m) => `Record: ${n} stelle su ${m}`, scenes: (n) => `${n} scene`,
        noVoice: 'La lettura ad alta voce non è disponibile su questo dispositivo.', notes: 'Note per i genitori',
        foot: 'Versetti in inglese: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Versetti in italiano: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. Per uso personale in famiglia.' }
};
const T = (o) => (o && typeof o === 'object' ? o[lang] : o);
const U = (k) => UI[lang][k];
const sc = (s) => s.replace(/LORD/g, '<span class="sc">Lord</span>');

function toast(m, good) { const t = $('#toast'); t.textContent = m; t.className = 'toast show' + (good ? ' good' : ''); clearTimeout(toast.h); toast.h = setTimeout(() => { t.className = 'toast'; }, 2800); }
function say(text) {
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/LORD/g, 'Lord')); u.lang = lang === 'it' ? 'it-IT' : 'en-GB'; u.rate = .9; speechSynthesis.speak(u); }
  catch (e) { toast(U('noVoice')); }
}
const scene = () => story.scenes[idx];

/* What each scene's code can use */
function api() {
  return {
    st: st[idx], data, lang, T, U, toast, $, svg: $('#art'),
    done(msg) { st[idx].done = true; if (msg) toast(T(msg), 1); if (scene().redrawOnDone) renderArt(); renderText(); },
    renderTask, redraw: renderArt,
    loop(step) { const me = idx, s0 = story; const tick = (n) => { if (idx !== me || story !== s0) return; if (step(n) !== false) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); },
    still: (() => { const me = idx, s0 = story; return () => idx === me && story === s0; })()
  };
}

/* ---------- menu ---------- */
function renderMenu() {
  cancelAnimationFrame(raf);
  $('#menu').hidden = false; $('#game').hidden = true;
  $('#choose').textContent = U('choose');
  $('#cards').innerHTML = B.stories.map((s, i) => {
    const best = +store.get('ba-stars-' + s.id) || 0, m = s.scenes.length;
    return `<button class="cardb" data-i="${i}"><svg viewBox="0 0 960 540" aria-hidden="true">${B.DEFS}${s.defs || ''}${s.scenes[s.cover || 0].art(false, { data: {}, st: {}, lang })}</svg>
      <span class="meta"><b>${T(s.title)}</b><span>${T(s.ref)} · ${U('scenes')(m)}</span>${best ? `<span class="best">${'★'.repeat(best)}${'☆'.repeat(m - best)} ${U('best')(best, m)}</span>` : ''}</span></button>`;
  }).join('');
  $('#cards').querySelectorAll('.cardb').forEach((b) => b.addEventListener('click', () => { location.hash = B.stories[+b.dataset.i].id; }));
}

/* ---------- game ---------- */
function openStory(s) {
  story = s; st = s.scenes.map((sc) => ({ done: !sc.task, ok: false, first: true }));
  $('#menu').hidden = true; $('#game').hidden = false; $('#cards').innerHTML = '';
  go(0);
}
function go(i) { idx = i; try { speechSynthesis.cancel(); } catch (e) {} renderArt(); renderText(); scrollTo({ top: 0, behavior: 'smooth' }); }

function renderArt() {
  cancelAnimationFrame(raf); data = {};
  const S = scene(), d = !!(st[idx].done && S.task), a = api();
  $('#art').innerHTML = B.DEFS + (story.defs || '') + S.art(d, a);
  if (S.start && !d) S.start(a);
}
function renderTask() {
  const S = scene(), el = $('#task'), h = S.taskHTML ? S.taskHTML(api()) : '';
  el.innerHTML = h; el.hidden = !h;
}
function verses() { const S = scene(); return (S.v || []).concat(st[idx].done && S.vDone ? S.vDone : []); }
function refText(keys) {
  /* Group verses by book and chapter: "Luke 2:7, 11; Matthew 2:2" */
  const parts = [];
  keys.forEach((k) => { const V = story.V[k], bk = T(V.b || story.book), [c, v] = T(V.r).split(':'); const last = parts[parts.length - 1];
    if (last && last.bk === bk && last.c === c) last.v.push(v); else parts.push({ bk, c, v: [v] }); });
  const fmt = (vs) => { const n = vs.map((x) => parseInt(x, 10)); return vs.length > 1 && n.every((x, i) => !i || x === n[i - 1] + 1) && vs.every((x) => /^\d+$/.test(x)) ? vs[0] + '–' + vs[vs.length - 1] : vs.join(', '); };
  return parts.map((p, i) => (i && parts[i - 1].bk === p.bk ? '' : p.bk) + p.c + ':' + fmt(p.v)).join('; ') + (lang === 'en' ? ' (NIV)' : ' (Nuova Riveduta 2006)');
}
function renderQuiz() {
  const S = scene(), s = st[idx], el = $('#quiz'), Q = S.quiz;
  if (!s.done || !Q) { el.innerHTML = ''; return; }
  const last = idx === story.scenes.length - 1, m = story.scenes.length;
  const stars = st.filter((x) => x.ok && x.first).length;
  el.innerHTML = `<span class="lbl">${Q.memory ? U('memory') : U('q')}</span><h4>${sc(T(Q.q))}</h4><div class="opts">${Q.o.map((o, i) => `<button data-i="${i}" class="${s.ok && i === Q.a ? 'right' : ''}" ${s.ok ? 'disabled' : ''}>${sc(T(o))}</button>`).join('')}</div>` +
    (last && s.ok ? `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(m - stars)} ${U('stars')(stars, m)}</div>` : '');
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    if (s.ok) return;
    if (+b.dataset.i === Q.a) {
      s.ok = true; const r = U('right'); toast(r[Math.floor(Math.random() * r.length)], 1);
      if (last) { const n = st.filter((x) => x.ok && x.first).length, k = 'ba-stars-' + story.id; if (n > (+store.get(k) || 0)) store.set(k, n); }
      renderText();
    } else { s.first = false; b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); toast(Q.hint && !s.hinted ? T(Q.hint) : U('wrong')); }
  }));
}
function renderText() {
  if (!story) return;
  const S = scene(), s = st[idx];
  $('#toMenu').textContent = U('menu'); $('#storyName').textContent = T(story.title);
  $('#sTitle').textContent = T(S.t);
  $('#narr').innerHTML = sc(T(S.n) + (s.done && S.nDone ? ' ' + T(S.nDone) : ''));
  $('#art').setAttribute('aria-label', T(S.t));
  const vs = verses(); $('#verse').hidden = !vs.length;
  $('#vText').innerHTML = vs.map((k) => `<p>${sc(story.V[k][lang])}</p>`).join('');
  $('#vRef').textContent = vs.length ? refText(vs) : '';
  $('#readN').innerHTML = SPK + '<span>' + U('read') + '</span>'; $('#readV').innerHTML = SPK + '<span>' + U('read') + '</span>';
  $('#back').textContent = '← ' + U('back'); $('#back').style.visibility = idx ? 'visible' : 'hidden';
  const last = idx === story.scenes.length - 1;
  $('#next').textContent = last ? U('again') : U('next') + ' →'; $('#next').disabled = !s.ok;
  $('#dots').innerHTML = story.scenes.map((_, i) => `<li class="${i === idx ? 'cur' : st[i].ok ? 'fin' : ''}"></li>`).join('');
  $('#notesT').textContent = U('notes'); $('#notesB').innerHTML = T(story.notes);
  renderTask(); renderQuiz();
}
function renderChrome() {
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lang));
  $('#home').textContent = U('title'); $('#tag').textContent = U('tag'); $('#foot').textContent = U('foot');
  document.title = U('title');
}

/* ---------- events ---------- */
function act(e) { if (!story) return; const el = e.target.closest('[data-act]'); if (el && scene().act) { scene().act(el, api()); if (e.type === 'click' && el.closest('#art')) el.blur(); } }
$('#art').addEventListener('click', act);
$('#task').addEventListener('click', act);
$('#art').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const el = e.target.closest('[data-act]'); if (el) { e.preventDefault(); act(e); } } });
$('#next').addEventListener('click', () => { if (idx === story.scenes.length - 1) location.hash = ''; else go(idx + 1); });
$('#back').addEventListener('click', () => { if (idx > 0) go(idx - 1); });
$('#toMenu').addEventListener('click', () => { location.hash = ''; });
$('#home').addEventListener('click', () => { location.hash = ''; });
$('#readN').addEventListener('click', () => say($('#narr').textContent));
$('#readV').addEventListener('click', () => say(verses().map((k) => story.V[k][lang]).join(' ')));
document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.l; store.set('bg-lang', lang); try { speechSynthesis.cancel(); } catch (e) {}
  renderChrome(); if (story) renderText(); else renderMenu();
}));
function route() {
  const id = location.hash.slice(1), s = B.stories.find((x) => x.id === id);
  if (s) { if (s !== story) openStory(s); } else { story = null; renderMenu(); }
}
window.addEventListener('hashchange', route);
renderChrome(); route();
}
