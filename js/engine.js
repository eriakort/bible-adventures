/* Game engine: story menu, scene flow, follow-along speech, coloring/print, Challenge Mode, drag/drop, FX, SFX, age modes, sticker book, PWA. */
{
const B = window.BA;
const SFX = window.BA_SFX || new Proxy({}, { get: () => () => {} });
const $ = (s) => document.querySelector(s);

const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const VOL_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const VOL_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>';
const CHEST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9z"/><path d="M3 10a9 5 0 0 1 18 0"/><path d="M12 10v4"/></svg>';
const TROPHY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/></svg>';
const BRUSH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 3l3 3-9.5 9.5-3-3L18 3z"/><path d="M8.5 12.5C6 12.5 5 14.5 5 16c0 1.5-1 2.5-2 3 2 .8 4.5.5 6-1 1-1 1.5-2.5-.5-5.5z"/></svg>';
const PRINT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>';
const DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>';

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  getJSON(k) {
    const raw = this.get(k);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  },
  setJSON(k, v) {
    try { this.set(k, JSON.stringify(v)); } catch (e) {}
  }
};

const SESSION_KEY = 'ba-session-v1';
const PROG_PREFIX = 'ba-prog-';

let lang = store.get('bg-lang') || 'en';
let age = store.get('ba-age') || '5-7';
let autoRead = store.get('ba-autoread') === '1';
let story = null, idx = 0, st = [], raf = 0, data = {}, dragState = null;
let coloringMode = false;
let notesOpen = false;
let speechTokens = [], speechTimer = 0, speechFallbackTimer = 0, speechRestoreEl = null, speechOriginalHTML = '';
let deferredPrompt = null, isInstalled = false, isIOS = false;
let chMode = 'timeline', chState = null;
let chRounds = { timeline: null, blitz: null };
let isBooting = true;

const TIMELINE_ORDER = ['creation', 'noah', 'abraham', 'joseph', 'bush', 'redsea', 'jericho', 'samuel', 'david', 'jonah', 'daniel', 'birth', 'samaritan', 'zacchaeus', 'easter', 'paulsilas'];

const UI = {
  en: {
    title: 'Bible Adventures', tag: 'Play the stories, read the verses', choose: 'Choose a story',
    menu: '← All stories', next: 'Next', back: 'Back', again: 'Back to the stories',
    replay: 'Play again', nextStory: 'Next story →',
    livingLabel: 'Story Time · Living the Verse',
    tryThis: 'Try it this week:',
    pledgeBtn: 'I’ll try this!',
    pledgeDone: '✓ Challenge accepted!',
    pledgeToast: 'Wonderful! God is with you as you live his Word!',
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
    stickersSub: 'Finish stories to collect every animated sticker. Tap any unlocked sticker to hear it chime and read its Life Story!',
    stickerLocked: 'Finish this story to unlock',
    stickerUnlocked: (n) => `New sticker unlocked: ${n}!`,
    close: 'Close',
    shelfStats: (s, ms, k, mk, c) => `${s} / ${ms} stars · ${k} / ${mk} stickers${c ? ` · ${c} crowns` : ''}`,
    colorMode: 'Coloring',
    printPage: 'Print',
    challengeBtn: 'Challenge',
    chTitle: 'Bible Challenge',
    chTimeline: 'Timeline Order',
    chBlitz: 'Quiz Blitz',
    tlSub: 'Put these 5 Bible stories in order from earliest (1) to latest (5)! Tap a story to place it.',
    tlSlot: (n) => `${n}. Tap a story below`,
    tlCheck: 'Check Order',
    tlNew: 'New Round',
    tlWin: 'Perfect timeline! You earned a Challenge Crown!',
    tlOops: 'Not quite in order yet — tap a placed card to move it and try again!',
    blitzSub: (i, n, scN) => `Question ${i} of ${n} · Score: ${scN}`,
    blitzDone: (scN, n) => `You scored ${scN} of ${n}!`,
    blitzCrown: 'Great Bible knowledge! Challenge Crown earned!',
    blitzRetry: 'Good try! Play another round to earn a Challenge Crown (4+ right).',
    installApp: 'Install App',
    installIOS: 'Install on iPad / iPhone',
    iosBody: '1. Tap the Share button in Safari’s toolbar. 2. Scroll down and tap “Add to Home Screen” so you can play anytime, even offline!',
    offline: 'Offline Mode — Ready to play',
    foot: 'English verses: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Italian verses: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. For personal family use.'
  },
  it: {
    title: 'Avventure nella Bibbia', tag: 'Gioca le storie, leggi i versetti', choose: 'Scegli una storia',
    menu: '← Tutte le storie', next: 'Avanti', back: 'Indietro', again: 'Torna alle storie',
    replay: 'Rigioca', nextStory: 'Storia successiva →',
    livingLabel: 'Racconto · Vivere il versetto',
    tryThis: 'Prova questa settimana:',
    pledgeBtn: 'Ci provo!',
    pledgeDone: '✓ Sfida accettata!',
    pledgeToast: 'Bravissimo! Dio è con te mentre vivi la sua Parola!',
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
    stickersSub: 'Completa le storie per raccogliere tutti gli adesivi. Tocca un adesivo sbloccato per farlo brillare e leggere la sua storia di oggi!',
    stickerLocked: 'Completa la storia per sbloccarlo',
    stickerUnlocked: (n) => `Nuovo adesivo sbloccato: ${n}!`,
    close: 'Chiudi',
    shelfStats: (s, ms, k, mk, c) => `${s} / ${ms} stelle · ${k} / ${mk} adesivi${c ? ` · ${c} corone` : ''}`,
    colorMode: 'Da colorare',
    printPage: 'Stampa',
    challengeBtn: 'Sfida',
    chTitle: 'Sfida Biblica',
    chTimeline: 'Ordine Cronologico',
    chBlitz: 'Quiz Lampo',
    tlSub: 'Metti queste 5 storie bibliche in ordine dalla più antica (1) alla più recente (5)! Tocca una storia per inserirla.',
    tlSlot: (n) => `${n}. Tocca una storia qui sotto`,
    tlCheck: 'Controlla ordine',
    tlNew: 'Nuova partita',
    tlWin: 'Ordine perfetto! Hai vinto una Corona Sfida!',
    tlOops: 'Non è ancora nell’ordine giusto — tocca una casella per toglierla e riprova!',
    blitzSub: (i, n, scN) => `Domanda ${i} di ${n} · Punti: ${scN}`,
    blitzDone: (scN, n) => `Hai fatto ${scN} su ${n}!`,
    blitzCrown: 'Ottima conoscenza biblica! Hai vinto una Corona Sfida!',
    blitzRetry: 'Bel tentativo! Riprova per vincere una Corona Sfida (almeno 4 giuste).',
    installApp: 'Installa App',
    installIOS: 'Installa su iPad / iPhone',
    iosBody: '1. Tocca il pulsante Condividi nella barra di Safari. 2. Scorri e tocca «Aggiungi alla schermata Home» per giocare anche offline!',
    offline: 'Modalità offline — Tutto pronto',
    foot: 'Versetti in inglese: New International Version® Anglicised, NIV®, Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. Versetti in italiano: La Sacra Bibbia Nuova Riveduta 2006 © Società Biblica di Ginevra. Per uso personale in famiglia.'
  }
};

const T = (o) => (o && typeof o === 'object' ? o[lang] : o);
const U = (k) => UI[lang][k];
const sc = (s) => s.replace(/LORD/g, '<span class="sc">Lord</span>');

function toast(m, good) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = m;
  t.className = 'toast show' + (good ? ' good' : '');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.className = 'toast'; }, 2800);
}

/* ---------- Follow-Along Speech Highlighting ---------- */
function setSpeaking(mode) {
  document.body.classList.toggle('speaking-n', mode === 'n');
  document.body.classList.toggle('speaking-v', mode === 'v');
  document.body.classList.toggle('speaking-l', mode === 'l');
  document.body.classList.toggle('speaking-sl', mode === 'sl');
}

function clearHighlight() {
  clearTimeout(speechTimer);
  clearTimeout(speechFallbackTimer);
  speechTokens = [];
  if (speechRestoreEl && speechRestoreEl.isConnected) {
    speechRestoreEl.innerHTML = speechOriginalHTML;
  }
  speechRestoreEl = null;
  speechOriginalHTML = '';
}

function stopSpeech() {
  setSpeaking('');
  clearHighlight();
  try { speechSynthesis.cancel(); } catch (e) {}
}

function prepareTokens(container) {
  speechRestoreEl = container;
  speechOriginalHTML = container.innerHTML;
  const tokens = [];
  let charPos = 0;

  function wrapNode(node) {
    if (node.nodeType === 3) {
      const txt = node.nodeValue;
      if (!txt) return;
      const frag = document.createDocumentFragment();
      const parts = txt.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          charPos += part.length;
        } else {
          const span = document.createElement('span');
          span.className = 'w-tok';
          span.textContent = part;
          const start = charPos;
          charPos += part.length;
          tokens.push({ el: span, start, end: charPos });
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === 1) {
      Array.from(node.childNodes).forEach(wrapNode);
    }
  }

  Array.from(container.childNodes).forEach(wrapNode);
  speechTokens = tokens;
  return container.textContent.replace(/LORD/g, 'Lord');
}

function highlightAt(i) {
  speechTokens.forEach((t, k) => t.el.classList.toggle('hl', k === i));
}

function say(targetSel, mode, fallbackText) {
  stopSpeech();
  const el = targetSel ? $(targetSel) : null;
  const text = el ? prepareTokens(el) : (fallbackText || '').replace(/LORD/g, 'Lord');
  if (!text) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'it' ? 'it-IT' : 'en-GB';
    u.rate = age === '5-7' ? 0.88 : 0.94;
    let boundarySeen = false;
    let fbIdx = 0;

    const runFallback = () => {
      if (boundarySeen || fbIdx >= speechTokens.length || !speechRestoreEl) return;
      highlightAt(fbIdx);
      const wordLen = Math.max(2, speechTokens[fbIdx].end - speechTokens[fbIdx].start);
      fbIdx++;
      const ms = Math.max(190, Math.round((130 + wordLen * 44) / u.rate));
      speechFallbackTimer = setTimeout(runFallback, ms);
    };

    u.onstart = () => {
      setSpeaking(mode || 'n');
      if (speechTokens.length) highlightAt(0);
      speechTimer = setTimeout(() => { if (!boundarySeen) runFallback(); }, 650);
    };
    u.onboundary = (e) => {
      if (typeof e.charIndex !== 'number') return;
      boundarySeen = true;
      clearTimeout(speechFallbackTimer);
      const ci = e.charIndex;
      let match = speechTokens.findIndex((t) => ci >= t.start && ci <= t.end);
      if (match === -1) match = speechTokens.findIndex((t) => t.start >= ci);
      if (match >= 0) highlightAt(match);
    };
    u.onend = () => { setSpeaking(''); clearHighlight(); };
    u.onerror = () => { setSpeaking(''); clearHighlight(); };
    speechSynthesis.speak(u);
  } catch (e) {
    setSpeaking('');
    clearHighlight();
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
      saveStoryProgress();
    },
    renderTask() {
      renderTask();
      saveStoryProgress();
    },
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
  if (!s.vTarget || (s.vLang && s.vLang !== lang && !s.ok)) {
    s.vLang = lang;
    s.vTarget = buildTargetWords(Q);
    const indexed = s.vTarget.map((w, i) => ({ w, i }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    if (indexed.length > 2 && indexed.every((x, i) => x.i === i)) {
      [indexed[0], indexed[1]] = [indexed[1], indexed[0]];
    }
    s.vPool = indexed;
    s.vPicked = [];
    saveStoryProgress();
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

let activeStickerId = null;

function renderStickerStory(s) {
  const box = $('#stStoryBox');
  if (!box) return;
  if (!s || !s.living) { box.hidden = true; box.innerHTML = ''; return; }
  const L = s.living;
  box.hidden = false;
  box.innerHTML = `<div class="living-head">
      <div class="living-title">
        <svg viewBox="0 0 80 80" aria-hidden="true">${B.STICKERS[s.id] || ''}</svg>
        <div><span class="living-eyebrow">${U('livingLabel')} · ${T(L.verse)}</span><h4>${T(L.title)}</h4></div>
      </div>
      <button class="ghost" id="readStL">${SPK}<span>${U('read')}</span></button>
    </div>
    <p class="living-story" id="stLivingText">${T(L.story)}</p>
    <div class="try-it"><p><b>${U('tryThis')}</b> ${T(L.tryIt)}</p></div>`;
  $('#readStL')?.addEventListener('click', () => say('#stLivingText', 'sl'));
}

function openStickers(opts) {
  const silent = !!(opts && opts.silent);
  if (!silent) SFX.tap();
  const dlg = $('#stickersDlg');
  $('#stTitle').textContent = U('stickersTitle');
  $('#stSub').textContent = U('stickersSub');
  $('#closeStickers').textContent = U('close');
  const unlocked = B.stories.filter((s) => !!(store.get('ba-sticker-' + s.id) || (+store.get('ba-stars-' + s.id) || 0) > 0));
  if (!unlocked.some((s) => s.id === activeStickerId)) activeStickerId = unlocked[0]?.id || null;
  $('#stGrid').innerHTML = B.stories.map((s) => {
    const best = +store.get('ba-stars-' + s.id) || 0;
    const got = !!(store.get('ba-sticker-' + s.id) || best > 0);
    const gold = best >= s.scenes.length;
    const art = B.STICKERS[s.id] || '';
    return `<button class="sticker-card ${got ? 'got' : 'locked'}${gold ? ' gold' : ''}${s.id === activeStickerId ? ' sel' : ''}" data-sid="${s.id}" ${got ? '' : 'aria-disabled="true"'}>
      <svg viewBox="0 0 80 80" aria-hidden="true">${art}</svg>
      <b>${T(s.title)}</b>
      <span>${got ? (gold ? '★ ' + U('best')(best, s.scenes.length) : T(s.ref)) : U('stickerLocked')}</span>
    </button>`;
  }).join('');
  $('#stGrid').querySelectorAll('.sticker-card.got').forEach((b) => b.addEventListener('click', () => {
    SFX.sparkle();
    stopSpeech();
    activeStickerId = b.dataset.sid;
    $('#stGrid').querySelectorAll('.sticker-card.sel').forEach((c) => c.classList.remove('sel'));
    b.classList.add('sel');
    b.classList.remove('pop');
    void b.offsetWidth;
    b.classList.add('pop');
    const stObj = B.stories.find((x) => x.id === activeStickerId);
    renderStickerStory(stObj);
    saveSession();
  }));
  const curObj = B.stories.find((x) => x.id === activeStickerId);
  renderStickerStory(curObj);
  dlg.hidden = false;
  saveSession();
  if (!silent) $('#closeStickers').focus();
}

function closeStickers() {
  stopSpeech();
  $('#stickersDlg').hidden = true;
  saveSession();
}

/* ---------- Session & Story Progress Persistence ---------- */
function serializeChState(state) {
  if (!state) return null;
  if (state.mode === 'timeline') {
    return {
      mode: 'timeline',
      target: state.target,
      cards: state.cards,
      slots: state.slots,
      checked: !!state.checked,
      won: !!state.won
    };
  }
  if (state.mode === 'blitz' && Array.isArray(state.list)) {
    return {
      mode: 'blitz',
      list: state.list.map((item) => ({
        storyId: item.story ? item.story.id : item.storyId,
        sceneKey: item.scene ? item.scene.key : item.sceneKey
      })),
      i: state.i || 0,
      score: state.score || 0,
      answered: !!state.answered,
      chosen: typeof state.chosen === 'number' ? state.chosen : -1,
      done: !!state.done
    };
  }
  return null;
}

function hydrateChState(raw) {
  if (!raw || !raw.mode) return null;
  if (raw.mode === 'timeline') {
    if (!Array.isArray(raw.target) || !Array.isArray(raw.cards) || !Array.isArray(raw.slots)) return null;
    if (raw.target.length !== 5 || raw.cards.length !== 5 || raw.slots.length !== 5) return null;
    const validCard = (id) => B.stories.some((s) => s.id === id);
    const validSlot = (id) => id === null || validCard(id);
    if (!raw.target.every(validCard) || !raw.cards.every(validCard) || !raw.slots.every(validSlot)) return null;
    return {
      mode: 'timeline',
      target: raw.target.slice(),
      cards: raw.cards.slice(),
      slots: raw.slots.slice(),
      checked: !!raw.checked,
      won: !!raw.won
    };
  }
  if (raw.mode === 'blitz') {
    if (!Array.isArray(raw.list) || !raw.list.length) return null;
    const list = [];
    for (const ref of raw.list) {
      const s = B.stories.find((x) => x.id === ref.storyId);
      const scItem = s && s.scenes.find((x) => x.key === ref.sceneKey);
      if (!s || !scItem || !scItem.quiz || scItem.quiz.memory) return null;
      list.push({ story: s, scene: scItem, quiz: scItem.quiz });
    }
    return {
      mode: 'blitz',
      list,
      i: Math.max(0, Math.min(list.length - 1, +raw.i || 0)),
      score: Math.max(0, Math.min(list.length, +raw.score || 0)),
      answered: !!raw.answered,
      chosen: typeof raw.chosen === 'number' ? raw.chosen : -1,
      done: !!raw.done
    };
  }
  return null;
}

function saveStoryProgress() {
  if (isBooting || !story || !Array.isArray(st) || st.length !== story.scenes.length) return;
  const cleanSt = st.map((item) => {
    const out = {
      done: !!item.done,
      ok: !!item.ok,
      first: item.first !== false
    };
    if (item.hinted) out.hinted = true;
    if (typeof item.k === 'number') out.k = item.k;
    if (typeof item.vLang === 'string') out.vLang = item.vLang;
    if (Array.isArray(item.vTarget)) out.vTarget = item.vTarget;
    if (Array.isArray(item.vPool)) out.vPool = item.vPool;
    if (Array.isArray(item.vPicked)) out.vPicked = item.vPicked;
    return out;
  });
  store.setJSON(PROG_PREFIX + story.id, { idx, st: cleanSt });
}

function loadStoryProgress(s) {
  const saved = store.getJSON(PROG_PREFIX + s.id);
  if (!saved || !Array.isArray(saved.st) || saved.st.length !== s.scenes.length) return null;
  const safeIdx = Math.max(0, Math.min(s.scenes.length - 1, Number.isInteger(saved.idx) ? saved.idx : 0));
  const restoredSt = s.scenes.map((scItem, i) => {
    const raw = saved.st[i] || {};
    const item = {
      done: !scItem.task ? true : !!raw.done,
      ok: !!raw.ok,
      first: raw.first !== false
    };
    if (raw.hinted) item.hinted = true;
    if (typeof raw.k === 'number') item.k = raw.k;
    if (typeof raw.vLang === 'string') item.vLang = raw.vLang;
    if (Array.isArray(raw.vTarget) && Array.isArray(raw.vPool) && Array.isArray(raw.vPicked)) {
      item.vTarget = raw.vTarget.slice();
      item.vPool = raw.vPool.map((p) => ({ w: p.w, i: p.i }));
      item.vPicked = raw.vPicked.slice();
    }
    return item;
  });
  return { idx: safeIdx, st: restoredSt };
}

function clearStoryProgress(storyId) {
  if (storyId) store.del(PROG_PREFIX + storyId);
}

function saveSession() {
  if (isBooting) return;
  if (chState && (chState.mode === 'timeline' || chState.mode === 'blitz')) {
    chRounds[chState.mode] = chState;
  }
  const chEl = $('#challenge');
  const view = chEl && !chEl.hidden ? 'challenge' : story ? 'story' : 'menu';
  const notesEl = $('.notes');
  if (notesEl && view === 'story') notesOpen = !!notesEl.open;
  const dlg = $('#stickersDlg');
  store.setJSON(SESSION_KEY, {
    view,
    storyId: story ? story.id : null,
    coloringMode: !!coloringMode,
    notesOpen: !!notesOpen,
    stickerOpen: !!(dlg && !dlg.hidden),
    activeStickerId: activeStickerId || null,
    chMode,
    chRounds: {
      timeline: serializeChState(chRounds.timeline),
      blitz: serializeChState(chRounds.blitz)
    },
    scrollY: Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0))
  });
}

/* ---------- Challenge Mode (Timeline Order & Quiz Blitz) ---------- */
function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initTimelineRound() {
  const pool = shuffleArr(TIMELINE_ORDER).slice(0, 5);
  const target = TIMELINE_ORDER.filter((id) => pool.includes(id));
  const cards = shuffleArr(target);
  if (cards.every((id, i) => id === target[i])) [cards[0], cards[1]] = [cards[1], cards[0]];
  chState = { mode: 'timeline', target, cards, slots: Array(5).fill(null), checked: false, won: false };
  chRounds.timeline = chState;
  saveSession();
}

function initBlitzRound() {
  const questions = [];
  B.stories.forEach((s) => {
    s.scenes.forEach((scItem) => {
      if (scItem.quiz && !scItem.quiz.memory) {
        questions.push({ story: s, scene: scItem, quiz: scItem.quiz });
      }
    });
  });
  const picked = shuffleArr(questions).slice(0, 6);
  chState = { mode: 'blitz', list: picked, i: 0, score: 0, answered: false, chosen: -1, done: false };
  chRounds.blitz = chState;
  saveSession();
}

function openChallenge(mode, opts = {}) {
  const { fromRestore = false } = opts;
  if (!fromRestore) SFX.tap();
  stopSpeech();
  cancelAnimationFrame(raf);
  story = null;
  if (mode) chMode = mode;
  chState = chRounds[chMode] || null;
  if (!chState || (!fromRestore && ((chMode === 'timeline' && chState.won) || (chMode === 'blitz' && chState.done)))) {
    if (chMode === 'timeline') initTimelineRound();
    else initBlitzRound();
  }
  $('#menu').hidden = true;
  $('#game').hidden = true;
  $('#challenge').hidden = false;
  renderChallenge();
  saveSession();
}

function renderChallenge() {
  $('#chToMenu').textContent = U('menu');
  $('#chTitle').textContent = U('chTitle');
  document.querySelectorAll('.ch-mode button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.cm === chMode));
    b.textContent = b.dataset.cm === 'timeline' ? U('chTimeline') : U('chBlitz');
  });

  const body = $('#chBody');
  if (!chState || chState.mode !== chMode) {
    if (chMode === 'timeline') initTimelineRound();
    else initBlitzRound();
  }

  if (chMode === 'timeline') {
    const used = new Set(chState.slots.filter(Boolean));
    const allFilled = chState.slots.every(Boolean);
    body.innerHTML = `<p class="ch-sub">${U('tlSub')}</p>
      <div class="tl-slots">${chState.slots.map((sid, i) => {
        if (!sid) return `<button class="tl-slot" data-slot="${i}"><span>${U('tlSlot')(i + 1)}</span></button>`;
        const stObj = B.stories.find((x) => x.id === sid);
        const cls = chState.checked ? (chState.target[i] === sid ? ' ok' : ' bad') : '';
        return `<button class="tl-slot filled${cls}" data-slot="${i}">
          <svg viewBox="0 0 80 80" aria-hidden="true">${B.STICKERS[sid] || ''}</svg>
          <b>${i + 1}. ${T(stObj.title)}</b>
          ${chState.checked ? `<span>${T(stObj.ref)}</span>` : ''}
        </button>`;
      }).join('')}</div>
      <div class="tl-pool">${chState.cards.map((sid) => {
        const stObj = B.stories.find((x) => x.id === sid);
        return `<button class="tl-item" data-card="${sid}" ${used.has(sid) || chState.won ? 'disabled' : ''}>
          <svg viewBox="0 0 80 80" aria-hidden="true">${B.STICKERS[sid] || ''}</svg>
          <span>${T(stObj.title)}</span>
        </button>`;
      }).join('')}</div>
      <div class="nav">
        <button class="ghost" id="tlNew">${U('tlNew')}</button>
        <button class="primary" id="tlCheck" ${!allFilled || chState.won ? 'disabled' : ''}>${U('tlCheck')}</button>
      </div>`;

    body.querySelectorAll('[data-card]').forEach((b) => b.addEventListener('click', () => {
      if (chState.won) return;
      const emptyIdx = chState.slots.indexOf(null);
      if (emptyIdx === -1) return;
      SFX.tap();
      chState.slots[emptyIdx] = b.dataset.card;
      chState.checked = false;
      renderChallenge();
      saveSession();
    }));

    body.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => {
      if (chState.won) return;
      const i = +b.dataset.slot;
      if (!chState.slots[i]) return;
      SFX.step();
      chState.slots[i] = null;
      chState.checked = false;
      renderChallenge();
      saveSession();
    }));

    $('#tlNew')?.addEventListener('click', () => {
      SFX.tap();
      initTimelineRound();
      renderChallenge();
    });

    $('#tlCheck')?.addEventListener('click', () => {
      chState.checked = true;
      const win = chState.slots.every((sid, i) => sid === chState.target[i]);
      if (win) {
        chState.won = true;
        SFX.fanfare();
        store.set('ba-crowns', (+store.get('ba-crowns') || 0) + 1);
        toast(U('tlWin'), 1);
      } else {
        SFX.oops();
        toast(U('tlOops'));
      }
      renderChallenge();
      saveSession();
    });
    return;
  }

  // Quiz Blitz
  if (chState.done) {
    const won = chState.score >= 4;
    body.innerHTML = `<div class="stars">${'★'.repeat(chState.score)}${'☆'.repeat(chState.list.length - chState.score)} ${U('blitzDone')(chState.score, chState.list.length)}</div>
      <p class="ch-sub">${won ? U('blitzCrown') : U('blitzRetry')}</p>
      <div class="nav"><button class="primary" id="blNew">${U('tlNew')}</button></div>`;
    $('#blNew')?.addEventListener('click', () => {
      SFX.tap();
      initBlitzRound();
      renderChallenge();
    });
    return;
  }

  const cur = chState.list[chState.i];
  const Q = cur.quiz;
  body.innerHTML = `<div class="row"><span class="ch-sub">${T(cur.story.title)} · ${T(cur.story.ref)}</span><span class="ch-sub">${U('blitzSub')(chState.i + 1, chState.list.length, chState.score)}</span></div>
    <h3 style="margin:0;font:800 clamp(22px,3vw,28px)/1.15 'Baloo 2',Nunito,sans-serif">${sc(T(Q.q))}</h3>
    <div class="opts">${Q.o.map((o, i) => {
      let cls = '';
      if (chState.answered) {
        if (i === Q.a) cls = 'right';
        else if (i === chState.chosen) cls = 'wrong';
      }
      return `<button data-i="${i}" class="${cls}" ${chState.answered ? 'disabled' : ''}>${sc(T(o))}</button>`;
    }).join('')}</div>
    <div class="nav"><span></span><button class="primary" id="blNext" ${chState.answered ? '' : 'disabled'}>${chState.i === chState.list.length - 1 ? U('tlNew') : U('next') + ' →'}</button></div>`;

  body.querySelectorAll('.opts button').forEach((b) => b.addEventListener('click', () => {
    if (chState.answered) return;
    chState.answered = true;
    chState.chosen = +b.dataset.i;
    if (chState.chosen === Q.a) {
      chState.score++;
      SFX.win();
    } else {
      SFX.oops();
    }
    if (chState.i === chState.list.length - 1) {
      chState.done = true;
      if (chState.score >= 4) {
        SFX.fanfare();
        store.set('ba-crowns', (+store.get('ba-crowns') || 0) + 1);
      }
    }
    renderChallenge();
    saveSession();
  }));

  $('#blNext')?.addEventListener('click', () => {
    SFX.tap();
    chState.i++;
    chState.answered = false;
    chState.chosen = -1;
    renderChallenge();
    saveSession();
  });
}

/* ---------- menu ---------- */
function renderMenu() {
  cancelAnimationFrame(raf);
  stopSpeech();
  $('#menu').hidden = false;
  $('#game').hidden = true;
  $('#challenge').hidden = true;
  $('#choose').textContent = U('choose');

  const [stars, maxStars] = totalStars();
  const got = unlockedCount();
  const crowns = +store.get('ba-crowns') || 0;
  $('#shelfStats').textContent = U('shelfStats')(stars, maxStars, got, B.stories.length, crowns);
  $('#openChallenge').innerHTML = TROPHY + `<span>${U('challengeBtn')}</span>`;
  $('#openStickers').innerHTML = CHEST + `<span>${U('stickersBtn')} (${got}/${B.stories.length})</span>`;

  $('#cards').innerHTML = B.stories.map((s, i) => {
    const best = +store.get('ba-stars-' + s.id) || 0, m = s.scenes.length;
    const hasSticker = !!(store.get('ba-sticker-' + s.id) || best > 0);
    return `<button class="cardb" data-i="${i}"><svg viewBox="0 0 960 540" aria-hidden="true">${B.DEFS}${s.defs || ''}${s.scenes[s.cover || 0].art(false, { data: {}, st: {}, lang, age })}</svg>
      <span class="meta"><b>${T(s.title)}</b><span>${T(s.ref)} · ${U('scenes')(m)}${hasSticker ? ' · ★' : ''}</span>${best ? `<span class="best">${'★'.repeat(best)}${'☆'.repeat(m - best)} ${U('best')(best, m)}</span>` : ''}</span></button>`;
  }).join('');
  $('#cards').querySelectorAll('.cardb').forEach((b) => b.addEventListener('click', () => {
    SFX.tap();
    const targetStory = B.stories[+b.dataset.i];
    const prog = loadStoryProgress(targetStory);
    if (prog && prog.idx === targetStory.scenes.length - 1 && prog.st[prog.idx]?.ok) {
      clearStoryProgress(targetStory.id);
    }
    location.hash = targetStory.id;
  }));
  saveSession();
}

/* ---------- game ---------- */
function openStory(s, opts = {}) {
  const { reset = false, fromRestore = false } = opts;
  story = s;
  if (reset) clearStoryProgress(s.id);
  const prog = reset ? null : loadStoryProgress(s);
  st = prog ? prog.st : s.scenes.map((scItem) => ({ done: !scItem.task, ok: false, first: true }));
  const startIdx = prog ? prog.idx : 0;
  $('#menu').hidden = true;
  $('#challenge').hidden = true;
  $('#game').hidden = false;
  $('#cards').innerHTML = '';
  const notesEl = $('.notes');
  if (notesEl) notesEl.open = !!notesOpen;
  go(startIdx, { scrollTop: !fromRestore, autoSpeak: !fromRestore });
}

function go(i, opts = {}) {
  const { scrollTop = true, autoSpeak = true } = opts;
  idx = i;
  stopSpeech();
  renderArt(true);
  renderText();
  saveStoryProgress();
  saveSession();
  if (autoRead && autoSpeak) {
    setTimeout(() => {
      if (story && idx === i) say('#narr', 'n');
    }, 280);
  }
  if (scrollTop) scrollTo({ top: 0, behavior: 'smooth' });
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
  saveStoryProgress();
}

function renderQuiz() {
  const S = scene(), s = st[idx], el = $('#quiz'), Q = S.quiz;
  if (!s.done || !Q) { el.innerHTML = ''; return; }
  const last = idx === story.scenes.length - 1, m = story.scenes.length;
  const stars = st.filter((x) => x.ok && x.first).length;

  const endActions = () => {
    if (!last || !s.ok) return '';
    const nextIdx = B.stories.indexOf(story) + 1;
    const nxt = nextIdx > 0 && nextIdx < B.stories.length ? B.stories[nextIdx] : null;
    const L = story.living;
    const pledged = store.get('ba-pledge-' + story.id) === '1';
    const livingHTML = L ? `<section class="living-card" aria-label="${U('livingLabel')}">
        <div class="living-head">
          <div class="living-title">
            <svg viewBox="0 0 80 80" aria-hidden="true">${B.STICKERS[story.id] || ''}</svg>
            <div><span class="living-eyebrow">${U('livingLabel')} · ${T(L.verse)}</span><h4>${T(L.title)}</h4></div>
          </div>
          <button class="ghost" id="readL">${SPK}<span>${U('read')}</span></button>
        </div>
        <p class="living-story" id="livingText">${T(L.story)}</p>
        <div class="try-it">
          <p><b>${U('tryThis')}</b> ${T(L.tryIt)}</p>
          <button class="pledge-btn${pledged ? ' done' : ''}" id="pledgeBtn" aria-pressed="${pledged}">${pledged ? U('pledgeDone') : U('pledgeBtn')}</button>
        </div>
      </section>` : '';
    return `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(m - stars)} ${U('stars')(stars, m)}</div>
      ${livingHTML}
      <div class="row" style="gap:8px;justify-content:flex-start">
        <button class="ghost" id="replayStory">${U('replay')}</button>
        ${nxt ? `<button class="primary" id="nextStory">${U('nextStory')}</button>` : ''}
      </div>`;
  };
  const bindEndActions = () => {
    $('#readL')?.addEventListener('click', () => say('#livingText', 'l'));
    $('#pledgeBtn')?.addEventListener('click', () => {
      if (!story) return;
      const key = 'ba-pledge-' + story.id;
      const nextVal = store.get(key) === '1' ? '0' : '1';
      store.set(key, nextVal);
      if (nextVal === '1') {
        SFX.win();
        fx('sparkle', 480, 260);
        toast(U('pledgeToast'), 1);
      } else {
        SFX.step();
      }
      renderQuiz();
    });
    $('#replayStory')?.addEventListener('click', () => { SFX.tap(); openStory(story, { reset: true }); });
    $('#nextStory')?.addEventListener('click', () => {
      SFX.tap();
      const curId = story?.id;
      const nextIdx = B.stories.indexOf(story) + 1;
      if (curId) clearStoryProgress(curId);
      if (nextIdx > 0 && nextIdx < B.stories.length) location.hash = B.stories[nextIdx].id;
    });
  };

  if (Q.memory && age === '8-12') {
    ensureVerseState(s, Q);
    if (s.ok) {
      el.innerHTML = `<span class="lbl">${U('buildVerse')}</span><p class="verse-done">${sc(s.vTarget.join(' '))}</p>${endActions()}`;
      bindEndActions();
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
      saveStoryProgress();
      renderQuiz();
    }));

    el.querySelectorAll('[data-pos]').forEach((b) => b.addEventListener('click', () => {
      SFX.step();
      s.vPicked.splice(+b.dataset.pos, 1);
      saveStoryProgress();
      renderQuiz();
    }));

    $('#vreset')?.addEventListener('click', () => {
      SFX.step();
      s.vPicked = [];
      saveStoryProgress();
      renderQuiz();
    });
    return;
  }

  el.innerHTML = `<span class="lbl">${Q.memory ? U('memory') : U('q')}</span><h4>${sc(T(Q.q))}</h4><div class="opts">${Q.o.map((o, i) => `<button data-i="${i}" class="${s.ok && i === Q.a ? 'right' : ''}" ${s.ok ? 'disabled' : ''}>${sc(T(o))}</button>`).join('')}</div>${endActions()}`;
  bindEndActions();

  el.querySelectorAll('.opts button').forEach((b) => b.addEventListener('click', () => {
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
      saveStoryProgress();
    }
  }));
}

function renderText() {
  if (!story) return;
  stopSpeech();
  const S = scene(), s = st[idx];
  $('#toMenu').textContent = U('menu');
  $('#storyName').textContent = T(story.title);
  $('#sTitle').textContent = T(S.t);
  $('#narr').innerHTML = sc(T(S.n) + (s.done && S.nDone ? ' ' + T(S.nDone) : ''));
  $('#art').setAttribute('aria-label', T(S.t));

  const colorBtn = $('#colorModeBtn');
  if (colorBtn) {
    colorBtn.setAttribute('aria-pressed', String(coloringMode));
    colorBtn.innerHTML = BRUSH + `<span>${U('colorMode')}</span>`;
  }
  const printBtn = $('#printPageBtn');
  if (printBtn) {
    printBtn.innerHTML = PRINT + `<span>${U('printPage')}</span>`;
  }
  $('#stageBox')?.classList.toggle('coloring', coloringMode);

  const vs = verses();
  $('#verse').hidden = !vs.length;
  const hideVerseForPuzzle = S.quiz && S.quiz.memory && age === '8-12' && s.done && !s.ok;
  $('#vText').innerHTML = vs.map((k) => {
    let txt = story.V[k][lang];
    if (hideVerseForPuzzle) txt = '…';
    return `<p>${sc(txt)}</p>`;
  }).join('');
  const vRef = vs.length ? refText(vs) : '';
  $('#vRef').textContent = vRef;

  const cap = $('#printCap');
  if (cap) {
    cap.innerHTML = `${T(story.title)} — ${T(S.t)}${vRef ? `<small>${vRef}</small>` : ''}`;
  }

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

function updateInstallUI() {
  const btn = $('#installBtn');
  if (!btn) return;
  if (isInstalled || (!deferredPrompt && !isIOS)) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  btn.innerHTML = DOWN + `<span>${isIOS && !deferredPrompt ? U('installIOS') : U('installApp')}</span>`;
}

function updateOfflineUI() {
  const b = $('#offlineBadge');
  const txt = $('#offlineText');
  if (!b || !txt) return;
  txt.textContent = U('offline');
  b.hidden = navigator.onLine !== false;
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
  updateInstallUI();
  updateOfflineUI();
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
  fx(kind === 'fish' || kind === 'boat' ? 'splash' : 'sparkle', el);
  setTimeout(() => el.classList.remove('egg-pop'), 550);
}

function setDropRing(el, active) {
  $('#dropTargetRing')?.remove();
  const layer = $('#fx');
  if (!el || !layer) return;
  const tx = +(el.dataset.dropX ?? 480);
  const ty = +(el.dataset.dropY ?? 270);
  const tr = Math.min(130, Math.max(48, +(el.dataset.dropR ?? 180) * 0.55));
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('id', 'dropTargetRing');
  c.setAttribute('cx', String(tx));
  c.setAttribute('cy', String(ty));
  c.setAttribute('r', String(tr));
  c.setAttribute('fill', active ? 'rgba(127, 208, 138, 0.22)' : 'rgba(255, 251, 230, 0.14)');
  c.setAttribute('stroke', active ? '#7fd08a' : '#fffbe6');
  c.setAttribute('stroke-width', active ? '5' : '3.5');
  c.setAttribute('stroke-dasharray', '10 8');
  layer.appendChild(c);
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
    const tx = +(dragState.el.dataset.dropX ?? 480);
    const ty = +(dragState.el.dataset.dropY ?? 270);
    const tr = +(dragState.el.dataset.dropR ?? 180);
    setDropRing(dragState.el, Math.hypot(cx - tx, cy - ty) <= tr);
  }
});

window.addEventListener('pointerup', (e) => {
  if (!dragState) return;
  const { el, moved, baseTransform } = dragState;
  dragState = null;
  el.classList.remove('dragging');
  setDropRing(null);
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
  if (idx === story.scenes.length - 1) {
    clearStoryProgress(story.id);
    location.hash = '';
  } else {
    go(idx + 1);
  }
});
$('#back').addEventListener('click', () => { SFX.tap(); if (idx > 0) go(idx - 1); });
$('#toMenu').addEventListener('click', () => { SFX.tap(); location.hash = ''; });
$('#chToMenu')?.addEventListener('click', () => { SFX.tap(); location.hash = ''; });
$('#home').addEventListener('click', () => { SFX.tap(); location.hash = ''; });
$('#readN').addEventListener('click', () => say('#narr', 'n'));
$('#readV').addEventListener('click', () => say('#vText', 'v', verses().map((k) => story.V[k][lang]).join(' ')));

$('#colorModeBtn')?.addEventListener('click', () => {
  coloringMode = !coloringMode;
  SFX.tap();
  $('#stageBox')?.classList.toggle('coloring', coloringMode);
  $('#colorModeBtn').setAttribute('aria-pressed', String(coloringMode));
  saveSession();
});

$('.notes')?.addEventListener('toggle', () => {
  notesOpen = !!$('.notes')?.open;
  saveSession();
});

$('#printPageBtn')?.addEventListener('click', () => {
  SFX.tap();
  const prev = coloringMode;
  $('#stageBox')?.classList.add('coloring');
  const restore = () => {
    $('#stageBox')?.classList.toggle('coloring', prev);
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);
  try { window.print(); } catch (e) {}
  setTimeout(restore, 1500);
});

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
  if (!$('#stickersDlg').hidden) openStickers({ silent: true });
  if (!$('#challenge').hidden) renderChallenge();
  else if (story) renderText();
  else renderMenu();
}));

document.querySelectorAll('.age-sw button').forEach((b) => b.addEventListener('click', () => {
  SFX.tap();
  age = b.dataset.age;
  store.set('ba-age', age);
  renderChrome();
  if (story) renderText();
}));

$('#openChallenge')?.addEventListener('click', () => {
  location.hash = 'challenge';
});
document.querySelectorAll('.ch-mode button').forEach((b) => b.addEventListener('click', () => {
  SFX.tap();
  chMode = b.dataset.cm;
  chState = chRounds[chMode] || null;
  if (!chState) {
    if (chMode === 'timeline') initTimelineRound();
    else initBlitzRound();
  }
  renderChallenge();
  saveSession();
}));

$('#openStickers')?.addEventListener('click', openStickers);
$('#closeStickers')?.addEventListener('click', closeStickers);
$('#stickersDlg')?.addEventListener('click', (e) => {
  if (e.target.id === 'stickersDlg') closeStickers();
});
$('#closeIos')?.addEventListener('click', () => { $('#iosInstallDlg').hidden = true; });
$('#iosInstallDlg')?.addEventListener('click', (e) => {
  if (e.target.id === 'iosInstallDlg') $('#iosInstallDlg').hidden = true;
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!$('#stickersDlg').hidden) closeStickers();
    if (!$('#iosInstallDlg').hidden) $('#iosInstallDlg').hidden = true;
  }
});

/* ---------- PWA Install & Offline ---------- */
isInstalled = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  updateInstallUI();
});

window.addEventListener('appinstalled', () => {
  isInstalled = true;
  deferredPrompt = null;
  updateInstallUI();
});

$('#installBtn')?.addEventListener('click', async () => {
  SFX.tap();
  if (deferredPrompt) {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') isInstalled = true;
    deferredPrompt = null;
    updateInstallUI();
  } else if (isIOS) {
    $('#iosTitle').textContent = U('installIOS');
    $('#iosBody').textContent = U('iosBody');
    $('#closeIos').textContent = U('close');
    $('#iosInstallDlg').hidden = false;
  }
});

window.addEventListener('online', updateOfflineUI);
window.addEventListener('offline', updateOfflineUI);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

let scrollSaveTimer = 0;
window.addEventListener('scroll', () => {
  if (isBooting) return;
  clearTimeout(scrollSaveTimer);
  scrollSaveTimer = setTimeout(saveSession, 150);
}, { passive: true });
window.addEventListener('pagehide', () => {
  saveStoryProgress();
  saveSession();
});
window.addEventListener('beforeunload', () => {
  saveStoryProgress();
  saveSession();
});

function route(fromRestore = false) {
  const id = location.hash.replace(/^#/, '');
  if (id === 'challenge') { openChallenge(undefined, { fromRestore }); return; }
  const s = B.stories.find((x) => x.id === id);
  if (s) { if (s !== story) openStory(s, { fromRestore }); }
  else { story = null; renderMenu(); }
}

function restoreSession() {
  const saved = store.getJSON(SESSION_KEY);
  if (saved) {
    coloringMode = !!saved.coloringMode;
    notesOpen = !!saved.notesOpen;
    activeStickerId = saved.activeStickerId || null;
    if (saved.chMode === 'timeline' || saved.chMode === 'blitz') chMode = saved.chMode;
    if (saved.chRounds) {
      chRounds.timeline = hydrateChState(saved.chRounds.timeline);
      chRounds.blitz = hydrateChState(saved.chRounds.blitz);
    }
    chState = chRounds[chMode] || null;
  }

  renderChrome();

  const initialHash = location.hash.replace(/^#/, '');
  if (!initialHash && saved && saved.view && saved.view !== 'menu') {
    if (saved.view === 'challenge') {
      try { history.replaceState(null, '', '#challenge'); } catch (e) { location.hash = 'challenge'; }
      openChallenge(chMode, { fromRestore: true });
    } else if (saved.view === 'story' && saved.storyId) {
      const target = B.stories.find((x) => x.id === saved.storyId);
      if (target) {
        try { history.replaceState(null, '', '#' + target.id); } catch (e) { location.hash = target.id; }
        openStory(target, { fromRestore: true });
      } else {
        route(true);
      }
    } else {
      route(true);
    }
  } else {
    route(true);
  }

  if (saved && saved.stickerOpen) {
    openStickers({ silent: true });
  }
  if (saved && typeof saved.scrollY === 'number' && saved.scrollY > 0) {
    const sy = saved.scrollY;
    requestAnimationFrame(() => window.scrollTo(0, sy));
  }

  isBooting = false;
  saveSession();
}

window.addEventListener('hashchange', () => route(false));
restoreSession();
}
