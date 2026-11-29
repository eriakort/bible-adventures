/* Shared drawing helpers for all stories. Each story registers itself with BA.register(). */
window.BA = { stories: [], register(s) { this.stories.push(s); } };
{
const B = window.BA;

B.DEFS = `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc3ea"/><stop offset=".78" stop-color="#f7e2b6"/></linearGradient>
<linearGradient id="storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3744"/><stop offset="1" stop-color="#7d8794"/></linearGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1733"/><stop offset="1" stop-color="#34497a"/></linearGradient>
<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc6e8"/><stop offset=".55" stop-color="#f9d3a8"/><stop offset="1" stop-color="#f6b88a"/></linearGradient>
<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4f86"/><stop offset=".6" stop-color="#e49a74"/><stop offset="1" stop-color="#f6c48a"/></linearGradient>
<linearGradient id="hA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a55e"/><stop offset="1" stop-color="#b07a3b"/></linearGradient>
<linearGradient id="hB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9a55"/><stop offset="1" stop-color="#a26d36"/></linearGradient>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6bd7c"/><stop offset="1" stop-color="#c9955a"/></linearGradient>
<linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb7de"/><stop offset="1" stop-color="#3f88b8"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f86b5"/><stop offset="1" stop-color="#1d4f7a"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7fb3"/><stop offset="1" stop-color="#0b2846"/></linearGradient>
<linearGradient id="stormsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5b72"/><stop offset="1" stop-color="#16303f"/></linearGradient>
<radialGradient id="holy"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#fff1b3" stop-opacity=".8"/><stop offset="1" stop-color="#fff1b3" stop-opacity="0"/></radialGradient>
<filter id="glow" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<g id="sheep" data-egg="sheep" style="cursor:pointer"><ellipse cy="-15" rx="19" ry="11" fill="#f3ede1"/><circle cx="-10" cy="-21" r="7" fill="#fffdf7"/><circle cx="2" cy="-24" r="8" fill="#fffdf7"/><circle cx="12" cy="-19" r="7" fill="#fffdf7"/><g class="nod"><ellipse cx="21" cy="-17" rx="6" ry="5" fill="#3a2d22"/><circle cx="22.5" cy="-18" r="1" fill="#fff"/></g><path d="M-10 -5v8M9 -5v8" stroke="#3a2d22" stroke-width="3" stroke-linecap="round"/></g>
<g id="lion" data-egg="lion" style="cursor:pointer"><path class="tail" d="M-24 -20 q-14 -4 -12 -18" stroke="#c18f32" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cy="-18" rx="24" ry="12" fill="#d9a441"/><path d="M-14 -10v10M-4 -10v10M8 -10v10M16 -10v10" stroke="#c18f32" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="-27" r="14" fill="#8a5a1e"/><circle cx="24" cy="-26" r="9" fill="#e0ae4c"/><circle cx="27" cy="-28" r="1.6" fill="#222"/><path d="M28 -22 q3 2 6 0" stroke="#5a3a12" stroke-width="1.5" fill="none"/></g>
<g id="dove" data-egg="dove" style="cursor:pointer"><path class="wing" d="M-2 -2 q-8 -14 -18 -10 q8 4 12 10z" fill="#e8e6de"/><ellipse rx="11" ry="6" fill="#fbfbf7"/><circle cx="9" cy="-4" r="4.5" fill="#fbfbf7"/><path d="M13 -4 l5 1.5 -5 1.5z" fill="#e39b52"/><circle cx="10" cy="-5" r="1" fill="#222"/><path d="M-10 1 l-9 3 9 2z" fill="#e8e6de"/></g>
<g id="camel" data-egg="camel" style="cursor:pointer"><ellipse cy="-34" rx="26" ry="12" fill="#c99b62"/><ellipse cx="-4" cy="-46" rx="11" ry="9" fill="#c99b62"/><g class="nod"><path d="M20 -36 Q32 -52 32 -64" stroke="#c99b62" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="37" cy="-66" rx="9" ry="5.5" fill="#c99b62"/><circle cx="39" cy="-68" r="1.4" fill="#222"/></g><path d="M-17 -26v26M-7 -26v26M9 -26v26M18 -26v26" stroke="#b5884f" stroke-width="4.5" stroke-linecap="round"/></g>
</defs>`;

B.bez = (p0, p1, p2, t) => { const u = 1 - t; return [u*u*p0[0] + 2*u*t*p1[0] + t*t*p2[0], u*u*p0[1] + 2*u*t*p1[1] + t*t*p2[1]]; };

B.SKY = (o = {}) => {
  const id = o.sky || 'sky';
  let s = `<rect width="960" height="540" fill="url(#${id})"/>`;
  if (id === 'night') {
    s += `<circle cx="${o.moonX || 820}" cy="90" r="30" fill="#f4f1de"/><circle cx="${(o.moonX || 820) + 12}" cy="82" r="27" fill="#16244a"/>`;
    s += [[90,60],[200,120],[330,50],[460,100],[600,40],[700,130],[900,170],[260,190],[540,170],[140,155],[640,95]].map(([x,y], i) => `<g data-egg="star" style="cursor:pointer"><circle class="twinkle" style="animation-delay:${(i * 0.45).toFixed(2)}s" cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.6 : 1.9}" fill="#fff" opacity=".85"/><circle cx="${x}" cy="${y}" r="14" fill="transparent"/></g>`).join('');
  } else if (id !== 'storm' && o.sun !== false) {
    const x = o.sunX ?? 830, y = o.sunY ?? 92;
    s += `<circle class="pulse" cx="${x}" cy="${y}" r="66" fill="#ffe08a" opacity=".3"/><circle cx="${x}" cy="${y}" r="42" fill="#ffe08a"/>`;
  }
  if (id === 'storm') {
    s += `<g class="cloud"><ellipse cx="160" cy="60" rx="180" ry="50" fill="#262c36"/><ellipse cx="520" cy="40" rx="220" ry="55" fill="#2b313b"/><ellipse cx="860" cy="70" rx="170" ry="50" fill="#262c36"/></g>`;
  } else if (o.clouds !== false && id !== 'night') {
    s += `<g class="cloud"><ellipse cx="200" cy="90" rx="62" ry="18" fill="#fff" opacity=".85"/><ellipse cx="236" cy="77" rx="34" ry="16" fill="#fff" opacity=".85"/></g><g class="cloud c2"><ellipse cx="540" cy="58" rx="52" ry="14" fill="#fff" opacity=".7"/></g>`;
  }
  if (o.far !== false) s += `<path d="M0 262 Q120 200 260 240 T540 230 T820 226 T960 240 L960 540 L0 540Z" fill="${id === 'night' ? '#2a3557' : '#e9c891'}" opacity=".85"/>`;
  return s;
};
B.HILLS = `<path d="M0 320 Q195 210 400 330 L400 540 L0 540Z" fill="url(#hA)"/><path d="M560 330 Q770 200 960 300 L960 540 L560 540Z" fill="url(#hB)"/>`;
B.bush = (x, y, r) => `<g data-egg="bush" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#7d8a3c"/><ellipse cx="${x-r*.4}" cy="${y-r*.25}" rx="${r*.5}" ry="${r*.4}" fill="#94a24a"/></g>`;
B.FLOOR = `<path d="M0 408 Q480 362 960 408 L960 540 L0 540Z" fill="url(#fl)"/>` + B.bush(70,520,34) + B.bush(900,515,40) + B.bush(470,530,22);
B.tent = (x, y, c) => `<g data-egg="tent" style="cursor:pointer"><path d="M${x-36} ${y} L${x} ${y-48} L${x+36} ${y}Z" fill="${c}"/><path d="M${x} ${y-48} L${x-9} ${y} L${x+9} ${y}Z" fill="#3a2a1a" opacity=".55"/></g>`;
B.rain = (n = 70) => `<g class="rain" stroke="#c9d6e3" stroke-width="2" opacity=".6">${Array.from({length: n}, (_, i) => { const x = (i * 137) % 1000 - 20, y = (i * 71) % 560 - 20; return `<path d="M${x} ${y} l-8 26"/>`; }).join('')}</g>`;
B.waves = (y, c1, c2) => `<g class="wave"><path d="M-60 ${y} q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V540 H-60Z" fill="${c1}"/></g><g class="wave w2"><path d="M-20 ${y+22} q40 -16 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V540 H-20Z" fill="${c2}"/></g>`;

/* A simple storybook person, feet at (x,y), about 100 units tall at s=1. */
B.person = (o) => {
  const { x, y, s = 1, skin = '#c98b5b', tunic = '#d9c38f', hair = '#3b2414', beard = 0, robe = 0, veil = '',
          armL = 'M-12 -66 Q-22 -52 -22 -38', armR = 'M12 -66 Q22 -52 22 -38', under = '', over = '', flip = 0 } = o;
  const body = robe ? 'M-18 -5 Q-22 -58 -12 -72 L12 -72 Q22 -58 18 -5 Z' : 'M-17 -28 Q-21 -58 -12 -72 L12 -72 Q21 -58 17 -28 Z';
  const blinkDelay = ((Math.abs(Math.round(x)) * 17 + Math.abs(Math.round(y)) * 7) % 35) / 10;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${under}
 ${robe ? '' : `<path d="M-8 -3 L-7 -34 M8 -3 L7 -34" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>`}
 <ellipse cx="-9" cy="0" rx="7" ry="3" fill="#5a3a1e"/><ellipse cx="9" cy="0" rx="7" ry="3" fill="#5a3a1e"/>
 <path d="${body}" fill="${tunic}"/>
 <path d="M${robe ? '-18 -5 Q0 -1 18 -5' : '-17 -28 Q0 -24 17 -28'}" stroke="rgba(0,0,0,.18)" stroke-width="2" fill="none"/>
 <rect x="-17" y="-52" width="34" height="5" rx="2" fill="#6b4423"/>
 <path d="${armL}" stroke="${skin}" stroke-width="6" stroke-linecap="round" fill="none"/>
 <path d="${armR}" stroke="${skin}" stroke-width="6" stroke-linecap="round" fill="none"/>
 <rect x="-4" y="-78" width="8" height="8" fill="${skin}"/>
 <circle cy="-86" r="13" fill="${skin}"/>
 ${veil ? `<path d="M-15 -84 Q-16 -104 0 -104 Q16 -104 15 -84 L19 -60 Q0 -66 -19 -60Z" fill="${veil}"/>` :
   `<path d="M-13.5 -87 Q-13 -103 0 -102 Q13 -103 13.5 -87 Q9 -95 0 -95 Q-9 -95 -13.5 -87Z" fill="${hair}"/>`}
 ${beard ? `<path d="M-12 -84 Q0 ${beard === 2 ? -58 : -64} 12 -84 Q7 -77 0 -77 Q-7 -77 -12 -84Z" fill="${hair}"/>` : ''}
 <g class="eyes" style="animation-delay:${blinkDelay}s"><circle cx="-4.5" cy="-87" r="1.8" fill="#22170c"/><circle cx="4.5" cy="-87" r="1.8" fill="#22170c"/></g>
 <path d="M-4 -80 Q0 -77 4 -80" stroke="#22170c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 ${over}</g>`;
};

/* A kneeling, praying figure (side view), knees at (x,y). */
B.kneel = (o) => {
  const { x, y, s = 1, skin = '#c98b5b', tunic = '#d9c38f', hair = '#e9e4da', beard = 1 } = o;
  return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-34 0 Q-36 -14 -20 -16 L8 -16 Q14 -8 12 0Z" fill="${tunic}"/>
 <path d="M-14 -16 Q-18 -50 -4 -62 L10 -62 Q18 -44 10 -16Z" fill="${tunic}"/>
 <path d="M8 -54 Q24 -50 26 -66" stroke="${skin}" stroke-width="6" stroke-linecap="round" fill="none"/>
 <circle cx="4" cy="-74" r="12" fill="${skin}"/>
 <path d="M-8 -76 Q-6 -90 6 -88 Q14 -86 14 -78 Q6 -84 -8 -76Z" fill="${hair}"/>
 ${beard ? `<path d="M6 -70 Q14 -56 16 -72Z" fill="${hair}"/>` : ''}
 <circle cx="10" cy="-76" r="1.6" fill="#22170c"/></g>`;
};

/* Jesus: a first-century Jewish man in a plain tunic and outer cloak. No halo; the text gives no description of his looks. */
B.jesus = (x, y, s, o = {}) => B.person({ x, y, s, tunic: '#ece2cc', hair: '#3b2414', beard: 1, robe: 1, skin: '#b98256', ...o,
  over: '<path d="M-14 -72 Q-24 -40 -18 -6 L-8 -6 Q-12 -40 6 -70Z" fill="#8a5a3a"/>' + (o.over || '') });
/* Disciples and crowds */
B.PALETTE = ['#5b7fa6', '#a35b3a', '#c9774a', '#6a7a3a', '#d8a73c', '#3f6f8a', '#b98a6a', '#8a5a3a'];
B.crowd = (x, y, cols, rows, s = .55, gap = 26) => {
  let out = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, v = i % 3 === 1;
    out += B.person({ x: x + c * gap + (r % 2) * gap / 2, y: y + r * 16, s: s * (i % 5 === 4 ? .7 : 1), tunic: B.PALETTE[i % 8], hair: '#2a1a0c', veil: v ? B.PALETTE[(i + 3) % 8] : '', robe: v, beard: v ? 0 : 1 });
  }
  return out;
};
/* An angel: the Bible rarely describes angels' looks, so the game shows only light. */
B.angel = (x, y, r = 90) => `<g class="pulse"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#holy)"/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#fffbe6" opacity=".9"/></g>`;

/* Collectible story stickers for the Treasure Chest */
B.STICKERS = {
  creation: '<circle cx="40" cy="40" r="32" fill="#7fc3ea"/><path d="M12 46 Q40 30 68 46 A32 32 0 0 1 12 46Z" fill="#5f8f3a"/><circle cx="25" cy="24" r="9" fill="#ffd86a"/><circle cx="56" cy="22" r="6" fill="#f4f1de"/>',
  noah: '<path d="M10 48 A30 30 0 0 1 70 48" fill="none" stroke="#e5534b" stroke-width="5"/><path d="M15 48 A25 25 0 0 1 65 48" fill="none" stroke="#f6d84a" stroke-width="5"/><path d="M20 48 A20 20 0 0 1 60 48" fill="none" stroke="#4a8fd4" stroke-width="5"/><g transform="translate(40 50) scale(1.1)"><ellipse rx="11" ry="6" fill="#fbfbf7"/><circle cx="9" cy="-4" r="4.5" fill="#fbfbf7"/><path d="M13 -4 l5 1.5 -5 1.5z" fill="#e39b52"/><path d="M15 -2 q8 -6 14 -2 q-6 5 -14 2z" fill="#6c9a3a"/></g>',
  abraham: '<circle cx="40" cy="40" r="30" fill="#16244a"/><path d="M22 58 L40 36 L58 58Z" fill="#d9c79f"/><path d="M40 36 L35 58 L45 58Z" fill="#5a3a1e"/><path d="M26 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd86a"/><path d="M48 16 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#ffd86a"/><circle cx="58" cy="30" r="2.5" fill="#fffbe6"/>',
  joseph: '<path d="M26 16 L54 16 L62 32 L54 36 L52 66 L28 66 L26 36 L18 32 Z" fill="#efe0b8" stroke="#8a5a2b" stroke-width="2"/><path d="M28 36 h24" stroke="#b8402e" stroke-width="5"/><path d="M28 48 h24" stroke="#2f5d9a" stroke-width="5"/><path d="M28 58 h24" stroke="#d4a72c" stroke-width="5"/>',
  bush: '<circle cx="40" cy="38" r="26" fill="#fff1b3" opacity=".75"/><ellipse cx="40" cy="54" rx="22" ry="13" fill="#546b2f"/><path d="M28 52 Q24 28 38 18 Q40 34 45 14 Q58 30 52 52Z" fill="#f28422"/><path d="M34 52 Q34 34 40 24 Q46 34 46 52Z" fill="#ffd86a"/>',
  redsea: '<rect x="10" y="34" width="60" height="32" rx="6" fill="#3f86b5"/><path d="M32 66 L48 66 L43 34 L37 34Z" fill="#e6bd7c"/><path d="M36 38 Q30 20 40 10 Q50 20 44 38Z" fill="#f29a3f"/><path d="M38 38 Q36 24 40 16 Q44 24 42 38Z" fill="#f6d84a"/>',
  jericho: '<path d="M16 54 Q46 50 58 22 Q62 14 54 14 Q48 34 16 44Z" fill="#e8d9b8" stroke="#a8946a" stroke-width="2"/><path d="M46 42 Q54 58 46 68" stroke="#d01f1f" stroke-width="4" fill="none" stroke-linecap="round"/>',
  samuel: '<circle cx="40" cy="24" r="18" fill="#fff1b3" opacity=".75"/><rect x="28" y="60" width="24" height="6" rx="2" fill="#c9952c"/><rect x="38" y="30" width="4" height="30" fill="#d4a72c"/><path d="M22 40 Q40 50 58 40 M28 34 Q40 42 52 34" stroke="#d4a72c" stroke-width="3" fill="none"/><path d="M40 22 q-3 -6 0 -10 q3 4 0 10 M22 33 q-2 -5 0 -8 q2 3 0 8 M58 33 q-2 -5 0 -8 q2 3 0 8" fill="#ffd86a"/>',
  david: '<path d="M20 56 Q40 24 60 56" stroke="#6b4423" stroke-width="3" fill="none"/><ellipse cx="40" cy="40" rx="14" ry="9" fill="#a8a296" stroke="#6f6a61" stroke-width="2"/><circle cx="22" cy="60" r="5" fill="#a8a296"/><circle cx="34" cy="63" r="5" fill="#a8a296"/><circle cx="46" cy="63" r="5" fill="#a8a296"/><circle cx="58" cy="60" r="5" fill="#a8a296"/>',
  jonah: '<g transform="translate(40 42) scale(.16)"><path d="M-230 0 Q-180 -95 0 -100 Q140 -98 200 -30 L290 -105 Q268 0 290 105 L200 30 Q140 98 0 100 Q-180 95 -230 0Z" fill="#5b7f93"/><circle cx="-182" cy="-32" r="15" fill="#fff"/><circle cx="-186" cy="-32" r="7.5" fill="#1a1a1a"/></g>',
  daniel: '<circle cx="40" cy="24" r="16" fill="#fff1b3" opacity=".8"/><g transform="translate(36 62) scale(.85)"><ellipse cy="-18" rx="22" ry="11" fill="#d9a441"/><circle cx="20" cy="-26" r="13" fill="#8a5a1e"/><circle cx="22" cy="-25" r="8" fill="#e0ae4c"/><circle cx="25" cy="-27" r="1.6" fill="#222"/></g>',
  birth: '<circle cx="40" cy="24" r="16" fill="#fff1b3" opacity=".75"/><path d="M40 10 l4 10 11 1 -9 7 3 11 -9 -6 -9 6 3 -11 -9 -7 11 -1z" fill="#ffd86a"/><path d="M22 48 h36 l-5 18 h-26z" fill="#9a8f80"/><ellipse cx="40" cy="46" rx="14" ry="5" fill="#f3ede1"/>',
  storm: '<rect x="10" y="44" width="60" height="22" rx="6" fill="#3f86b5"/><path d="M18 46 L62 46 Q56 58 46 60 L32 60 Q22 58 18 46Z" fill="#7a5230"/><path d="M40 46 V16" stroke="#5a3d22" stroke-width="3"/><path d="M38 18 L22 38 L38 38Z" fill="#e6dcc4"/>',
  heals: '<circle cx="40" cy="36" r="24" fill="#fff1b3" opacity=".8"/><rect x="16" y="46" width="48" height="10" rx="4" fill="#c9b48a" stroke="#8a6a44" stroke-width="2"/><path d="M40 20 v20 M30 30 h20" stroke="#b8792b" stroke-width="4" stroke-linecap="round"/>',
  feeding: '<path d="M18 42 h44 l-5 22 h-34z" fill="#b8884f" stroke="#7a5230" stroke-width="2"/><ellipse cx="32" cy="36" rx="11" ry="7" fill="#d9a55e" stroke="#9a6a2a" stroke-width="1.5"/><ellipse cx="48" cy="36" rx="11" ry="7" fill="#d9a55e" stroke="#9a6a2a" stroke-width="1.5"/><ellipse cx="40" cy="24" rx="12" ry="5" fill="#9aa7ad" stroke="#5f6a70" stroke-width="1.5"/><path d="M51 24 l7 -5 v10z" fill="#9aa7ad"/>',
  samaritan: '<circle cx="40" cy="40" r="30" fill="#f7e2b6"/><ellipse cx="26" cy="42" rx="9" ry="12" fill="#e0b23c" stroke="#7a4c15" stroke-width="2"/><rect x="23" y="25" width="6" height="6" fill="#e0b23c" stroke="#7a4c15" stroke-width="1.5"/><circle cx="52" cy="34" r="9" fill="#d9dfe6" stroke="#7d8794" stroke-width="2"/><circle cx="52" cy="50" r="9" fill="#d9dfe6" stroke="#7d8794" stroke-width="2"/>',
  children: '<circle cx="40" cy="40" r="30" fill="#8cc4ea"/><path d="M12 52 Q40 40 68 52 A30 30 0 0 1 12 52Z" fill="#7f9944"/><circle cx="24" cy="38" r="7.5" fill="#c98b5b"/><path d="M17 37 Q24 27 31 37Z" fill="#3b2414"/><path d="M15 58 L19 45 H29 L33 58Z" fill="#e07a5f"/><circle cx="40" cy="32" r="8.5" fill="#c98b5b"/><path d="M32 31 Q40 20 48 31Z" fill="#2a1a0c"/><path d="M30 58 L35 40 H45 L50 58Z" fill="#d8a73c"/><circle cx="56" cy="38" r="7.5" fill="#c98b5b"/><path d="M49 37 Q56 27 63 37Z" fill="#5a3418"/><path d="M47 58 L51 45 H61 L65 58Z" fill="#5b7fa6"/>',
  zacchaeus: '<circle cx="40" cy="40" r="30" fill="#8cc4ea"/><rect x="36" y="40" width="8" height="24" fill="#6b4423"/><circle cx="28" cy="34" r="14" fill="#5f8f3a"/><circle cx="52" cy="34" r="14" fill="#537f32"/><circle cx="40" cy="24" r="16" fill="#6d9e44"/><circle cx="40" cy="34" r="6" fill="#c48654"/><path d="M34 32 Q40 25 46 32Z" fill="#2a1a0c"/>',
  easter: '<path d="M14 62 Q14 22 40 20 Q66 22 66 62Z" fill="#9a8f80"/><path d="M30 62 V44 Q40 34 50 44 V62Z" fill="#fffbe6"/><circle cx="58" cy="54" r="10" fill="#8a8378" stroke="#5f584e" stroke-width="2"/><circle cx="40" cy="26" r="16" fill="#ffd86a" opacity=".55"/>',
  paulsilas: '<rect x="14" y="16" width="52" height="50" rx="6" fill="#2b2c34" stroke="#6f757e" stroke-width="3"/><path d="M28 16 V66 M52 16 V66" stroke="#6f757e" stroke-width="3" stroke-dasharray="14 14"/><circle cx="30" cy="48" r="6" fill="#ffd86a"/><path d="M35 48 V24 L50 20 V44" stroke="#ffd86a" stroke-width="3.5" fill="none"/><circle cx="45" cy="44" r="6" fill="#ffd86a"/>'
};

/* A reusable "tap N times" task. The scene's art reads a.st.k (taps so far); update() changes the drawing after each tap. */
B.k = (d, a, n) => (d ? n : (a.st.k || 0));
B.steps = (o) => ({
  task: 1,
  act: (el, a) => {
    if (a.st.done || el.dataset.act !== o.act || a.data.busy || (o.guard && !o.guard(el, a))) return;
    a.st.k = (a.st.k || 0) + 1; const k = a.st.k; if (o.update) o.update(a, k, el);
    if (o.sfx) a.sfx(o.sfx); else a.sfx('tap');
    if (el.closest('#art')) a.fx('sparkle', el);
    if (o.guard) { el.removeAttribute('data-act'); el.removeAttribute('tabindex'); el.style.cursor = 'default'; }
    const m = o.msgs && o.msgs[k - 1];
    const fin = () => { if (k >= o.n) a.done(o.done || m); else { if (m) a.toast(a.T(m), 1); a.renderTask(); } };
    if (o.wait) { a.data.busy = true; a.renderTask(); setTimeout(() => { if (!a.still()) return; a.data.busy = false; fin(); }, o.wait); } else fin();
  },
  taskHTML: (a) => a.st.done ? '' : (o.btn ? `<button class="big" data-act="${o.act}" ${a.data.busy ? 'disabled' : ''}>${a.T(typeof o.btn === 'function' ? o.btn(a.st.k || 0) : o.btn)}</button>` : '') +
    (o.label ? `<span>${a.T(o.label)}</span>` : '') + (o.n > 1 ? `<span class="slots">${Array.from({ length: o.n }, (_, i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>` : '')
});
}
