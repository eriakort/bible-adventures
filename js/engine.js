/* Game engine: story menu, scene flow, verses, tasks, drag/drop, FX, SFX, age modes, sticker book. */
{
const B = window.BA;
const SFX = window.BA_SFX || new Proxy({}, { get: () => () => {} });
const $ = (s) => document.querySelector(s);
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const VOL_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const VOL_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>';
const CHEST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9z"/><path d="M3 10a9 5 0 0 1 18 0"/><path d="M12 10v4"/></svg>';

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

let lang = store.get('bg-lang') || 'en';
let age = store.get('ba-age') || '5-7';
let autoRead = store.get('ba-autoread') === '1';
let story = null, idx = 0, st = [], raf = 0, data = {}, dragState = null;

const UI = {
  en: {
    title: 'Bible Adventures', tag: 'Play the stories, read the verses', choose: 'Choose a story',
    menu: '← All stories', next: 'Next', back: 'Back', again: 'Back to the stories',
    read: 'Read aloud', reading: 'Reading…', q: 'Question',
    memory: 'Memory verse: pick the missing word',
    buildVerse: 'Memory verse: tap the words in order!',
    clearWords: 'Reset',
    right: ['Well done!', 'Great reading!', 'That’s right!', 'Excellent!'],
    wrong: 'Not quite. Read the verse again and try once more!',
    wrongVerse: 'Almost! Check the word order and try again.',
    stars: (n, m) => `You earned ${n} of ${m} stars!`,
    best: (n, m) => `Best: ${n} of ${m} stars`,
    scenes: (n) => `${n} scenes`,
    noVoice: 'Read-aloud isn’t available on this device.',
    notes: 'Notes for parents',
    soundOn: 'Sound', soundOff: 'Muted',
    autoRead: 'Auto-read',
    age57: 'Ages 5–7', age812: 'Ages 8–12',
    stickersBtn: 'Sticker Chest',
    stickersTitle: 'Story Sticker Chest',
    stickersSub: 'Finish stories to collect every animated sticker. Tap any unlocked sticker to hear it chime!',
    stickerLocked: 'Finish this story to unlock',
    stickerUnlocked: (n) => `New sticker unlocked: ${n}!`,
    close: 'Close',
    shelfStats: (s, ms, k, mk) => `${s} / ${ms} stars · ${k} / ${mk} stickers`,
    dragHint: 'Tap or drag onto the target!',
    foot: 'English verses: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Italian verses: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. For personal family use.'
  },
  it: {
    title: 'Avventure nella Bibbia', tag: 'Gioca le storie, leggi i versetti', choose: 'Scegli una storia',
    menu: '← Tutte le storie', next: 'Avanti', back: 'Indietro', again: 'Torna alle storie',
    read: 'Leggi ad alta voce', reading: 'Sto leggendo…', q: 'Domanda',
    memory: 'Versetto da ricordare: scegli la parola mancante',
    buildVerse: 'Versetto da ricordare: tocca le parole in ordine!',
    clearWords: 'Ricomincia',
    right: ['Bravo!', 'Ottima lettura!', 'Esatto!', 'Eccellente!'],
    wrong: 'Non proprio. Rileggi il versetto e riprova!',
    wrongVerse: 'Quasi! Controlla l’ordine delle parole e riprova.',
    stars: (n, m) => `Hai guadagnato ${n} stelle su ${m}!`,
    best: (n, m) => `Record: ${n} stelle su ${m}`,
    scenes: (n) => `${n} scene`,
    noVoice: 'La lettura ad alta voce non è disponibile su questo dispositivo.',
    notes: 'Note per i genitori',
    soundOn: 'Audio', soundOff: 'Muto',
    autoRead: 'Lettura auto',
    age57: '5–7 anni', age812: '8–12 anni',
    stickersBtn: 'Scrigno adesivi',
    stickersTitle: 'Scrigno degli adesivi',
    stickersSub: 'Completa le storie per raccogliere tutti gli adesivi. Tocca un adesivo sbloccato per farlo brillare!',
    stickerLocked: 'Completa la storia per sbloccarlo',
    stickerUnlocked: (n) => `Nuovo adesivo sbloccato: ${n}!`,
    close: 'Chiudi',
    shelfStats: (s, ms, k, mk) => `${s} / ${ms} stelle · ${k} / ${mk} adesivi`,
    dragHint: 'Tocca o trascina al posto giusto!',
    foot: 'Versetti in inglese: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Versetti in italiano: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. Per uso personale in famiglia.'
  }
};

const T = (o) => (o && typeof o === 'object' ? o[lang] : o);
const U = (k) => UI[lang][k];
const sc = (s) => s.replace(/LORD/g, '<span class="sc">Lord</span>');

function toast(m, good) {
  const t = $('#toast');
  t.textContent = m;
  t.className = 'toast show' + (good ? ' good' : '');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.className = 'toast'; }, 2800);
}

function setSpeaking(on) {
  document.body.classList.toggle('speaking', !!on);
}

function stopSpeech() {
  setSpeaking(false);
  try { speechSynthesis.cancel(); } catch (e) {}
}

function say(text) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/LORD/g, 'Lord'));
    u.lang = lang === 'it' ? 'it-IT' : 'en-GB';
    u.rate = age === '5-7' ? 0.88 : 0.94;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    speechSynthesis.speak(u);
  } catch (e) {
    setSpeaking(false);
    toast(U('noVoice'));
  }
}

const scene = () => story.scenes[idx];

/* ---------- Stage FX ---------- */
function elCenter(el) {
  if (!el || typeof el === 'string') return [480, 270];
  try {
    const b = el.getBBox();
    if (b && (b.width || b.height)) {
      const m = el.getCTM && el.getCTM();
      const svgM = $('#art').getScreenCTM && $('#art').getScreenCTM();
      if (m && svgM) {
        const pt = $('#art').createSVGPoint();
        pt.x = b.x + b.width / 2;
        pt.y = b.y + b.height / 2;
        const p = pt.matrixTransform(svgM.inverse().multiply(m));
        if (Number.isFinite(p.x) && Number.isFinite(p.y)) return [p.x, p.y];
      }
      return [b.x + b.width / 2, b.y + b.height / 2];
    }
  } catch (e) {}
  return [480, 270];
}

function fx(type, target, py) {
  const svg = $('#art');
  if (!svg) return;
  if (type === 'shake') {
    const stg = $('.stage');
    if (stg) {
      stg.classList.remove('stage-shake');
      void stg.offsetWidth;
      stg.classList.add('stage-shake');
      setTimeout(() => stg.classList.remove('stage-shake'), 520);
    }
    return;
  }
  const layer = $('#fx');
  if (!layer) return;
  let x = 480, y = 270;
  if (typeof target === 'number') { x = target; y = py ?? 270; }
  else if (target) [x, y] = elCenter(target);

  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  let life = 900;

  if (type === 'sparkle') {
    const cols = ['#ffd86a', '#fffbe6', '#f29a3f', '#8cc4ea'];
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 34 + Math.random() * 34;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      p.setAttribute('cx', x.toFixed(1));
      p.setAttribute('cy', y.toFixed(1));
      p.setAttribute('r', (4 + (i % 3) * 1.5).toFixed(1));
      p.setAttribute('fill', cols[i % cols.length]);
      p.setAttribute('class', 'fx-pop');
      p.style.setProperty('--tx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      p.style.setProperty('--ty', `${(Math.sin(ang) * dist).toFixed(1)}px`);
      g.appendChild(p);
    }
  } else if (type === 'splash') {
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI * (0.15 + (i / 8) * 0.7);
      const dist = 36 + Math.random() * 44;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      p.setAttribute('cx', x.toFixed(1));
      p.setAttribute('cy', y.toFixed(1));
      p.setAttribute('r', (4 + (i % 3) * 1.5).toFixed(1));
      p.setAttribute('fill', i % 2 ? '#d6efff' : '#6fb7de');
      p.setAttribute('class', 'fx-pop');
      p.style.setProperty('--tx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      p.style.setProperty('--ty', `${(Math.sin(ang) * dist - 12).toFixed(1)}px`);
      g.appendChild(p);
    }
  } else if (type === 'dust') {
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2;
      const dist = 26 + Math.random() * 45;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      p.setAttribute('cx', x.toFixed(1));
      p.setAttribute('cy', y.toFixed(1));
      p.setAttribute('rx', '16');
      p.setAttribute('ry', '10');
      p.setAttribute('fill', i % 2 ? '#e6d2a8' : '#c9a56a');
      p.setAttribute('class', 'fx-dust');
      p.style.setProperty('--tx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      p.style.setProperty('--ty', `${(Math.sin(ang) * dist * 0.5 - 14).toFixed(1)}px`);
      g.appendChild(p);
    }
  } else if (type === 'flash') {
    life = 420;
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('width', '960');
    r.setAttribute('height', '540');
    r.setAttribute('fill', '#eef7ff');
    r.setAttribute('class', 'fx-flash');
    g.appendChild(r);
  } else if (type === 'confetti') {
    life = 1700;
    const cols = ['#ffd86a', '#e5534b', '#6cbf5a', '#4a8fd4', '#f29a3f', '#fffbe6'];
    for (let i = 0; i < 26; i++) {
      const cx = 100 + Math.random() * 760;
      const cy = 60 + Math.random() * 140;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      p.setAttribute('x', cx.toFixed(1));
      p.setAttribute('y', cy.toFixed(1));
      p.setAttribute('width', '10');
      p.setAttribute('height', '6');
      p.setAttribute('rx', '2');
      p.setAttribute('fill', cols[i % cols.length]);
      p.setAttribute('class', 'fx-fall');
      p.style.setProperty('--tx', `${((Math.random() - 0.5) * 140).toFixed(1)}px`);
      p.style.setProperty('--ty', `${(220 + Math.random() * 180).toFixed(1)}px`);
      p.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
      g.appendChild(p);
    }
  }

  layer.appendChild(g);
  setTimeout(() => g.remove(), life);
}

/* What each scene's code can use */
function api() {
  return {
    st: st[idx], data, lang, age, T, U, toast, $, svg: $('#art'),
    sfx: (name, arg) => { if (typeof SFX[name] === 'function') SFX[name](arg); },
    fx,
    done(msg) {
      st[idx].done = true;
      SFX.sparkle();
      fx('sparkle', 480, 220);
      if (msg) toast(T(msg), 1);
      if (scene().redrawOnDone) renderArt();
      renderText();
    },
    renderTask,
    redraw: renderArt,
    loop(step) {
      const me = idx, s0 = story;
      const tick = (n) => {
        if (idx !== me || story !== s0) return;
        if (step(n) !== false) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    still: (() => { const me = idx, s0 = story; return () => idx === me && story === s0; })()
  };
}

/* ---------- Word-Tile Memory Verse Builder (Ages 8–12) ---------- */
function cleanSentence(s) {
  return s.replace(/^[\s«“‘"']+|[\s»”’"']+$/g, '').trim();
}

function buildTargetWords(Q) {
  const ans = T(Q.o[Q.a]);
  const full = cleanSentence(T(Q.q).replace(/____/g, ans));
  const raw = full.split(/\s+/).filter(Boolean);
  // Group very short words with neighbors if > 9 tokens so tiles stay big and fun
  if (raw.length <= 9) return raw;
  const grouped = [];
  for (let i = 0; i < raw.length; i++) {
    if (grouped.length && (raw[i].length <= 2 || grouped[grouped.length - 1].length <= 2) && grouped.length + (raw.length - i) > 6) {
      grouped[grouped.length - 1] += ' ' + raw[i];
    } else {
      grouped.push(raw[i]);
    }
  }
  return grouped;
}

function ensureVerseState(s, Q) {
  if (!s.vTarget) {
    s.vTarget = buildTargetWords(Q);
    const indexed = s.vTarget.map((w, i) => ({ w, i }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    // Ensure not already completely in order if > 2 tokens
    if (indexed.length > 2 && indexed.every((x, i) => x.i === i)) {
      [indexed[0], indexed[1]] = [indexed[1], indexed[0]];
    }
    s.vPool = indexed;
    s.vPicked = [];
  }
}

/* ---------- Sticker Chest ---------- */
function unlockedCount() {
  return B.stories.filter((s) => store.get('ba-sticker-' + s.id) || (+store.get('ba-stars-' + s.id) || 0) > 0).length;
}

function totalStars() {
  let s = 0, m = 0;
  B.stories.forEach((stItem) => {
    s += (+store.get('ba-stars-' + stItem.id) || 0);
    m += stItem.scenes.length;
  });
  return [s, m];
}

function openStickers() {
  SFX.tap();
  const dlg = $('#stickersDlg');
  $('#stTitle').textContent = U('stickersTitle');
  $('#stSub').textContent = U('stickersSub');
  $('#closeStickers').textContent = U('close');
  $('#stGrid').innerHTML = B.stories.map((s) => {
    const best = +store.get('ba-stars-' + s.id) || 0;
    const got = !!(store.get('ba-sticker-' + s.id) || best > 0);
    const gold = best >= s.scenes.length;
    const art = B.STICKERS[s.id] || '';
    return `<button class="sticker-card ${got ? 'got' : 'locked'}${gold ? ' gold' : ''}" data-sid="${s.id}" ${got ? '' : 'aria-disabled="true"'}>
      <svg viewBox="0 0 80 80" aria-hidden="true">${art}</svg>
      <b>${T(s.title)}</b>
      <span>${got ? (gold ? '★ ' + U('best')(best, s.scenes.length) : T(s.ref)) : U('stickerLocked')}</span>
    </button>`;
  }).join('');
  $('#stGrid').querySelectorAll('.sticker-card.got').forEach((b) => b.addEventListener('click', () => {
    SFX.sparkle();
    b.classList.remove('pop');
    void b.offsetWidth;
    b.classList.add('pop');
  }));
  dlg.hidden = false;
  $('#closeStickers').focus();
}

function closeStickers() {
  $('#stickersDlg').hidden = true;
}

/* ---------- menu ---------- */
function renderMenu() {
  cancelAnimationFrame(raf);
  stopSpeech();
  $('#menu').hidden = false;
  $('#game').hidden = true;
  $('#choose').textContent = U('choose');

  const [stars, maxStars] = totalStars();
  const got = unlockedCount();
  $('#shelfStats').textContent = U('shelfStats')(stars, maxStars, got, B.stories.length);
  $('#openStickers').innerHTML = CHEST + `<span>${U('stickersBtn')} (${got}/${B.stories.length})</span>`;

  $('#cards').innerHTML = B.stories.map((s, i) => {
    const best = +store.get('ba-stars-' + s.id) || 0, m = s.scenes.length;
    const hasSticker = !!(store.get('ba-sticker-' + s.id) || best > 0);
    return `<button class="cardb" data-i="${i}"><svg viewBox="0 0 960 540" aria-hidden="true">${B.DEFS}${s.defs || ''}${s.scenes[s.cover || 0].art(false, { data: {}, st: {}, lang, age })}</svg>
      <span class="meta"><b>${T(s.title)}</b><span>${T(s.ref)} · ${U('scenes')(m)}${hasSticker ? ' · ★' : ''}</span>${best ? `<span class="best">${'★'.repeat(best)}${'☆'.repeat(m - best)} ${U('best')(best, m)}</span>` : ''}</span></button>`;
  }).join('');
  $('#cards').querySelectorAll('.cardb').forEach((b) => b.addEventListener('click', () => {
    SFX.tap();
    location.hash = B.stories[+b.dataset.i].id;
  }));
}

/* ---------- game ---------- */
function openStory(s) {
  story = s;
  st = s.scenes.map((scItem) => ({ done: !scItem.task, ok: false, first: true }));
  $('#menu').hidden = true;
  $('#game').hidden = false;
  $('#cards').innerHTML = '';
  go(0);
}

function go(i) {
  idx = i;
  stopSpeech();
  renderArt(true);
  renderText();
  if (autoRead) {
    setTimeout(() => {
      if (story && idx === i) say($('#narr').textContent);
    }, 280);
  }
  scrollTo({ top: 0, behavior: 'smooth' });
}

function renderArt(animateEnter = false) {
  cancelAnimationFrame(raf);
  data = {};
  const S = scene(), d = !!(st[idx].done && S.task), a = api();
  const svg = $('#art');
  svg.innerHTML = B.DEFS + (story.defs || '') + S.art(d, a) + '<g id="fx" pointer-events="none"></g>';
  if (animateEnter) {
    svg.classList.remove('scene-enter');
    void svg.offsetWidth;
    svg.classList.add('scene-enter');
  }
  if (S.start && !d) S.start(a);
}

function renderTask() {
  const S = scene(), el = $('#task'), h = S.taskHTML ? S.taskHTML(api()) : '';
  el.innerHTML = h;
  el.hidden = !h;
}

function verses() {
  const S = scene();
  return (S.v || []).concat(st[idx].done && S.vDone ? S.vDone : []);
}

function refText(keys) {
  const parts = [];
  keys.forEach((k) => {
    const V = story.V[k], bk = T(V.b || story.book), [c, v] = T(V.r).split(':');
    const last = parts[parts.length - 1];
    if (last && last.bk === bk && last.c === c) last.v.push(v);
    else parts.push({ bk, c, v: [v] });
  });
  const fmt = (vs) => {
    const n = vs.map((x) => parseInt(x, 10));
    return vs.length > 1 && n.every((x, i) => !i || x === n[i - 1] + 1) && vs.every((x) => /^\d+$/.test(x))
      ? vs[0] + '–' + vs[vs.length - 1]
      : vs.join(', ');
  };
  return parts.map((p, i) => (i && parts[i - 1].bk === p.bk ? '' : p.bk) + p.c + ':' + fmt(p.v)).join('; ') +
    (lang === 'en' ? ' (NIV)' : ' (Nuova Riveduta 2006)');
}

function completeQuiz(s, last) {
  s.ok = true;
  const r = U('right');
  toast(r[Math.floor(Math.random() * r.length)], 1);
  if (last) {
    SFX.fanfare();
    fx('confetti');
    const n = st.filter((x) => x.ok && x.first).length;
    const k = 'ba-stars-' + story.id;
    if (n > (+store.get(k) || 0)) store.set(k, n);
    const sk = 'ba-sticker-' + story.id;
    if (!store.get(sk)) {
      store.set(sk, '1');
      setTimeout(() => { if (story) toast(U('stickerUnlocked')(T(story.title)), 1); }, 1600);
    }
  } else {
    SFX.win();
    fx('sparkle', 480, 200);
  }
  renderText();
}

function renderQuiz() {
  const S = scene(), s = st[idx], el = $('#quiz'), Q = S.quiz;
  if (!s.done || !Q) { el.innerHTML = ''; return; }
  const last = idx === story.scenes.length - 1, m = story.scenes.length;
  const stars = st.filter((x) => x.ok && x.first).length;

  // Older kids (8-12) get interactive word-tile memory verse assembly
  if (Q.memory && age === '8-12') {
    ensureVerseState(s, Q);
    if (s.ok) {
      el.innerHTML = `<span class="lbl">${U('buildVerse')}</span><p class="verse-done">${sc(s.vTarget.join(' '))}</p>` +
        (last ? `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(m - stars)} ${U('stars')(stars, m)}</div>` : '');
      return;
    }
    const pickedSet = new Set(s.vPicked);
    el.innerHTML = `<span class="lbl">${U('buildVerse')}</span>
      <div class="vtray" id="vtray">${s.vPicked.map((poolIdx, pos) => `<button class="wtile in" data-pos="${pos}">${sc(s.vPool[poolIdx].w)}</button>`).join('') || `<span class="vph">…</span>`}</div>
      <div class="vpool" id="vpool">${s.vPool.map((item, poolIdx) => `<button class="wtile" data-pool="${poolIdx}" ${pickedSet.has(poolIdx) ? 'disabled' : ''}>${sc(item.w)}</button>`).join('')}</div>
      <div class="vact"><button class="ghost" id="vreset">${U('clearWords')}</button></div>`;

    el.querySelectorAll('[data-pool]').forEach((b) => b.addEventListener('click', () => {
      SFX.tap();
      s.vPicked.push(+b.dataset.pool);
      if (s.vPicked.length === s.vTarget.length) {
        const built = s.vPicked.map((pi) => s.vPool[pi].w).join(' ');
        const target = s.vTarget.join(' ');
        if (built === target) {
          completeQuiz(s, last);
          return;
        } else {
          s.first = false;
          SFX.oops();
          toast(U('wrongVerse'));
          const tray = $('#vtray');
          if (tray) {
            tray.classList.remove('no');
            void tray.offsetWidth;
            tray.classList.add('no');
          }
        }
      }
      renderQuiz();
    }));

    el.querySelectorAll('[data-pos]').forEach((b) => b.addEventListener('click', () => {
      SFX.step();
      s.vPicked.splice(+b.dataset.pos, 1);
      renderQuiz();
    }));

    $('#vreset')?.addEventListener('click', () => {
      SFX.step();
      s.vPicked = [];
      renderQuiz();
    });
    return;
  }

  el.innerHTML = `<span class="lbl">${Q.memory ? U('memory') : U('q')}</span><h4>${sc(T(Q.q))}</h4><div class="opts">${Q.o.map((o, i) => `<button data-i="${i}" class="${s.ok && i === Q.a ? 'right' : ''}" ${s.ok ? 'disabled' : ''}>${sc(T(o))}</button>`).join('')}</div>` +
    (last && s.ok ? `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(m - stars)} ${U('stars')(stars, m)}</div>` : '');

  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    if (s.ok) return;
    if (+b.dataset.i === Q.a) {
      completeQuiz(s, last);
    } else {
      s.first = false;
      SFX.oops();
      b.classList.remove('wrong');
      void b.offsetWidth;
      b.classList.add('wrong');
      toast(Q.hint && !s.hinted ? T(Q.hint) : U('wrong'));
      s.hinted = true;
    }
  }));
}

function renderText() {
  if (!story) return;
  const S = scene(), s = st[idx];
  $('#toMenu').textContent = U('menu');
  $('#storyName').textContent = T(story.title);
  $('#sTitle').textContent = T(S.t);
  $('#narr').innerHTML = sc(T(S.n) + (s.done && S.nDone ? ' ' + T(S.nDone) : ''));
  $('#art').setAttribute('aria-label', T(S.t));

  const vs = verses();
  $('#verse').hidden = !vs.length;
  // Hide exact memory verse spoiler while older-kid word builder is active
  const hideVerseForPuzzle = S.quiz && S.quiz.memory && age === '8-12' && s.done && !s.ok;
  $('#vText').innerHTML = vs.map((k) => {
    let txt = story.V[k][lang];
    if (hideVerseForPuzzle) txt = '…';
    return `<p>${sc(txt)}</p>`;
  }).join('');
  $('#vRef').textContent = vs.length ? refText(vs) : '';

  $('#readN').innerHTML = SPK + '<span>' + U('read') + '</span>';
  $('#readV').innerHTML = SPK + '<span>' + U('read') + '</span>';
  $('#back').textContent = '← ' + U('back');
  $('#back').style.visibility = idx ? 'visible' : 'hidden';
  const last = idx === story.scenes.length - 1;
  $('#next').textContent = last ? U('again') : U('next') + ' →';
  $('#next').disabled = !s.ok;
  $('#dots').innerHTML = story.scenes.map((_, i) => `<li class="${i === idx ? 'cur' : st[i].ok ? 'fin' : ''}"></li>`).join('');
  $('#notesT').textContent = U('notes');
  $('#notesB').innerHTML = T(story.notes);
  renderTask();
  renderQuiz();
}

function renderChrome() {
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lang));
  document.querySelectorAll('.age-sw button').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.age === age);
    b.textContent = b.dataset.age === '5-7' ? U('age57') : U('age812');
  });
  const muted = SFX.isMuted();
  const sndBtn = $('#soundToggle');
  if (sndBtn) {
    sndBtn.setAttribute('aria-pressed', String(!muted));
    sndBtn.innerHTML = (muted ? VOL_OFF : VOL_ON) + `<span>${muted ? U('soundOff') : U('soundOn')}</span>`;
  }
  const autoBtn = $('#autoToggle');
  if (autoBtn) {
    autoBtn.setAttribute('aria-pressed', String(autoRead));
    autoBtn.innerHTML = SPK + `<span>${U('autoRead')}</span>`;
  }
  $('#home').textContent = U('title');
  $('#tag').textContent = U('tag');
  $('#foot').textContent = U('foot');
  document.title = U('title');
}

/* ---------- Drag & Drop + Click / Easter Egg Events ---------- */
function svgCoords(clientX, clientY) {
  const svg = $('#art');
  const r = svg.getBoundingClientRect();
  return [(clientX - r.left) * (960 / r.width), (clientY - r.top) * (540 / r.height)];
}

function triggerAct(el, e) {
  if (!story || !el || !scene().act) return;
  scene().act(el, api());
  if (e && e.type === 'click' && el.closest('#art')) el.blur();
}

function triggerEgg(el) {
  const kind = el.dataset.egg;
  if (!kind) return;
  SFX.animal(kind);
  el.classList.remove('egg-pop');
  void el.getBBox();
  el.classList.add('egg-pop');
  fx('sparkle', el);
  setTimeout(() => el.classList.remove('egg-pop'), 550);
}

$('#art').addEventListener('pointerdown', (e) => {
  if (!story) return;
  const el = e.target.closest('[data-drag]');
  if (!el || !el.dataset.act) return;
  const [sx, sy] = svgCoords(e.clientX, e.clientY);
  const baseTransform = el.getAttribute('data-orig-t') ?? (el.getAttribute('transform') || '');
  el.setAttribute('data-orig-t', baseTransform);
  dragState = { el, sx, sy, moved: false, baseTransform };
  el.setPointerCapture?.(e.pointerId);
});

window.addEventListener('pointermove', (e) => {
  if (!dragState) return;
  const [cx, cy] = svgCoords(e.clientX, e.clientY);
  const dx = cx - dragState.sx, dy = cy - dragState.sy;
  if (!dragState.moved && Math.hypot(dx, dy) > 8) {
    dragState.moved = true;
    dragState.el.classList.add('dragging');
  }
  if (dragState.moved) {
    dragState.el.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) ${dragState.baseTransform}`);
  }
});

window.addEventListener('pointerup', (e) => {
  if (!dragState) return;
  const { el, moved, baseTransform } = dragState;
  dragState = null;
  el.classList.remove('dragging');
  if (!moved) return;
  const [cx, cy] = svgCoords(e.clientX, e.clientY);
  const tx = +(el.dataset.dropX ?? 480);
  const ty = +(el.dataset.dropY ?? 270);
  const tr = +(el.dataset.dropR ?? 180);
  if (Math.hypot(cx - tx, cy - ty) <= tr) {
    el.setAttribute('transform', baseTransform);
    el.dataset.justDragged = '1';
    setTimeout(() => delete el.dataset.justDragged, 100);
    triggerAct(el, e);
  } else {
    el.setAttribute('transform', baseTransform);
    SFX.step();
  }
});

function handleStageClick(e) {
  if (!story) return;
  const actEl = e.target.closest('[data-act]');
  if (actEl) {
    if (actEl.dataset.justDragged) return;
    triggerAct(actEl, e);
    return;
  }
  const eggEl = e.target.closest('[data-egg]');
  if (eggEl) triggerEgg(eggEl);
}

$('#art').addEventListener('click', handleStageClick);
$('#task').addEventListener('click', (e) => {
  if (!story) return;
  const el = e.target.closest('[data-act]');
  if (el) triggerAct(el, e);
});
$('#art').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const el = e.target.closest('[data-act]');
    if (el) { e.preventDefault(); triggerAct(el, e); }
  }
});

$('#next').addEventListener('click', () => {
  SFX.tap();
  if (idx === story.scenes.length - 1) location.hash = '';
  else go(idx + 1);
});
$('#back').addEventListener('click', () => { SFX.tap(); if (idx > 0) go(idx - 1); });
$('#toMenu').addEventListener('click', () => { SFX.tap(); location.hash = ''; });
$('#home').addEventListener('click', () => { SFX.tap(); location.hash = ''; });
$('#readN').addEventListener('click', () => say($('#narr').textContent));
$('#readV').addEventListener('click', () => say(verses().map((k) => story.V[k][lang]).join(' ')));

$('#soundToggle')?.addEventListener('click', () => {
  SFX.setMuted(!SFX.isMuted());
  renderChrome();
});
$('#autoToggle')?.addEventListener('click', () => {
  autoRead = !autoRead;
  store.set('ba-autoread', autoRead ? '1' : '0');
  SFX.tap();
  if (!autoRead) stopSpeech();
  renderChrome();
});

document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
  SFX.tap();
  lang = b.dataset.l;
  store.set('bg-lang', lang);
  stopSpeech();
  renderChrome();
  if (story) renderText();
  else renderMenu();
}));

document.querySelectorAll('.age-sw button').forEach((b) => b.addEventListener('click', () => {
  SFX.tap();
  age = b.dataset.age;
  store.set('ba-age', age);
  renderChrome();
  if (story) renderText();
}));

$('#openStickers')?.addEventListener('click', openStickers);
$('#closeStickers')?.addEventListener('click', closeStickers);
$('#stickersDlg')?.addEventListener('click', (e) => {
  if (e.target.id === 'stickersDlg') closeStickers();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#stickersDlg').hidden) closeStickers();
});

function route() {
  const id = location.hash.slice(1), s = B.stories.find((x) => x.id === id);
  if (s) { if (s !== story) openStory(s); }
  else { story = null; renderMenu(); }
}

window.addEventListener('hashchange', route);
renderChrome();
route();
}
