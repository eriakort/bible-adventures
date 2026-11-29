/* Noah's Ark — Genesis 6–9 */
{
const B = window.BA, P = B.person;

/* Noah's family: Noah, his wife, Shem, Ham, Japheth and their wives (Genesis 7:13) */
function family(x, y, s = 1, gap = 44) {
  const ppl = [
    { tunic: '#c9b48a', hair: '#eeeae2', beard: 2, robe: 1 },
    { tunic: '#d8b98a', veil: '#9c4a3a', robe: 1 },
    { tunic: '#5b7fa6', hair: '#3b2414', beard: 1 },
    { tunic: '#c9774a', veil: '#c9774a', robe: 1 },
    { tunic: '#a35b3a', hair: '#2a1a0c', beard: 1 },
    { tunic: '#e0c27a', veil: '#d1a54a', robe: 1 },
    { tunic: '#3f6f8a', hair: '#5a3418', beard: 1 },
    { tunic: '#b98a6a', veil: '#8a5a3a', robe: 1 }
  ];
  return ppl.map((p, i) => P({ x: x + i * gap * s, y: y + (i % 2) * 6, s: s * (p.veil ? .92 : 1), skin: i % 3 ? '#c98b5b' : '#c48654', ...p })).join('');
}
const noah = (x, y, s, o = {}) => P({ x, y, s, tunic: '#c9b48a', hair: '#eeeae2', beard: 2, robe: 1, ...o });

/* The ark: 300 x 50 x 30 cubits (Genesis 6:15), drawn 600 long and 60 high to keep the 10:1 length-to-height ratio. */
function ark(x, y, stage) {
  let s = '';
  if (stage === 0) s += [0, 1, 2, 3, 4].map((i) => `<rect x="${x + 180 + i * 8}" y="${y - 12 - i * 9}" width="240" height="9" rx="3" fill="#a8743d" stroke="#7a5230"/>`).join('');
  if (stage === 1) s += `<g stroke="#8a5a2b" stroke-width="4" stroke-linecap="round">${Array.from({ length: 21 }, (_, i) => `<path d="M${x + i * 30} ${y} V${y - 46}"/>`).join('')}<path d="M${x} ${y} H${x + 600} M${x} ${y - 46} H${x + 600} M${x} ${y - 23} H${x + 600}"/></g>`;
  if (stage >= 2) {
    s += `<rect x="${x}" y="${y - 46}" width="600" height="46" rx="4" fill="${stage >= 3 ? '#3d2c1d' : '#a8743d'}" stroke="${stage >= 3 ? '#21170e' : '#7a5230'}" stroke-width="2"/>`;
    s += `<path d="M${x} ${y - 31} H${x + 600} M${x} ${y - 16} H${x + 600}" stroke="${stage >= 3 ? '#2a1e13' : '#8a5a2b'}" stroke-width="1.5"/>`;
  }
  if (stage >= 4) {
    s += `<path d="M${x - 6} ${y - 46} L${x + 606} ${y - 46} L${x + 584} ${y - 62} L${x + 16} ${y - 62}Z" fill="#5a3d22" stroke="#21170e" stroke-width="2"/>`;
    s += `<rect x="${x + 10}" y="${y - 52}" width="580" height="5" fill="#f3d9a0" opacity=".55"/>`;
    s += `<rect x="${x + 388}" y="${y - 42}" width="26" height="36" rx="2" fill="#6b4a2a" stroke="#21170e" stroke-width="2"/>`;
  }
  return s;
}
const ARKX = 180, ARKY = 440;
const BUILD = [
  { en: 'The frame is up!', it: 'La struttura è pronta!' },
  { en: 'Now the planks of wood.', it: 'Ora le tavole di legno.' },
  { en: 'Coated with pitch inside and out (6:14).', it: 'Spalmata di pece dentro e fuori (6:14).' },
  { en: 'A roof, an opening and a door. The ark is finished!', it: 'Un tetto, un’apertura e una porta. L’arca è finita!' }
];
const GROUPS = [
  { name: { en: 'sheep', it: 'pecore' }, cx: 760, cy: 490 },
  { name: { en: 'lions', it: 'leoni' }, cx: 330, cy: 500 },
  { name: { en: 'camels', it: 'cammelli' }, cx: 150, cy: 505 },
  { name: { en: 'doves', it: 'colombe' }, cx: 760, cy: 200 }
];
const BIRDS = [
  { use: 'raven', cls: 'flyAway', msg: { en: 'The raven kept flying back and forth until the water had dried up (8:7).', it: 'Il corvo andava e veniva finché le acque si asciugarono (8:7).' } },
  { use: 'dove', cls: 'flyBack', msg: { en: 'The dove found nowhere to rest, so it came back to Noah (8:8–9).', it: 'La colomba non trovò dove posarsi e tornò da Noè (8:8-9).' } },
  { use: 'dove', cls: 'flyBack', leaf: 1, msg: { en: 'Seven days later the dove came back with an olive leaf!', it: 'Sette giorni dopo la colomba tornò con una foglia d’ulivo!' } },
  { use: 'dove', cls: 'flyAway', msg: { en: 'After seven more days Noah sent the dove again, and it did not come back (8:12).', it: 'Dopo altri sette giorni Noè mandò di nuovo la colomba, e non tornò più (8:12).' } }
];
const LEAF = '<path d="M14 -2 q10 -8 18 -2 q-8 6 -18 2z" fill="#6c9a3a"/><path d="M14 -2 L30 -3" stroke="#4d7426" stroke-width="1"/>';
const ground = `<path d="M0 400 Q480 360 960 400 L960 540 L0 540Z" fill="url(#fl)"/>`;

B.register({
  id: 'noah',
  title: { en: 'Noah’s Ark', it: 'L’arca di Noè' },
  ref: { en: 'Genesis 6–9', it: 'Genesi 6-9' },
  book: { en: 'Genesis ', it: 'Genesi ' },
  defs: `<defs>
<g id="raven"><path d="M-2 -2 q-8 -14 -18 -10 q8 4 12 10z" fill="#2b2b35"/><ellipse rx="11" ry="6" fill="#1d1d24"/><circle cx="9" cy="-4" r="4.5" fill="#1d1d24"/><path d="M13 -5 l6 2 -6 1.5z" fill="#3a3a44"/><circle cx="10" cy="-5" r="1" fill="#ddd"/><path d="M-10 1 l-9 3 9 2z" fill="#2b2b35"/></g>
<linearGradient id="bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5534b"/><stop offset=".2" stop-color="#f29a3f"/><stop offset=".4" stop-color="#f6d84a"/><stop offset=".6" stop-color="#6cbf5a"/><stop offset=".8" stop-color="#4a8fd4"/><stop offset="1" stop-color="#7a5fb8"/></linearGradient></defs>`,
  V: {
    v9: { r: '6:9', en: 'This is the account of Noah and his family. Noah was a righteous man, blameless among the people of his time, and he walked faithfully with God.', it: 'Questa è la posterità di Noè. Noè fu uomo giusto, integro, ai suoi tempi; Noè camminò con Dio.' },
    v14: { r: '6:14', en: 'So make yourself an ark of cypress wood; make rooms in it and coat it with pitch inside and out.', it: 'Fatti un’arca di legno di gofer; falla a stanze, e spalmala di pece di dentro e di fuori.' },
    v2: { r: '7:2', en: 'Take with you seven pairs of every kind of clean animal, a male and its mate, and one pair of every kind of unclean animal, a male and its mate,', it: 'Di ogni specie di animali puri prendine sette paia, maschio e femmina; e degli animali impuri un paio, maschio e femmina.' },
    v3: { r: '7:3', en: 'and also seven pairs of every kind of bird, male and female, to keep their various kinds alive throughout the earth.', it: 'Anche degli uccelli del cielo prendine sette paia, maschio e femmina, per conservarne in vita la razza sulla faccia di tutta la terra;' },
    v12: { r: '7:12', en: 'And rain fell on the earth for forty days and forty nights.', it: 'Piovve sulla terra quaranta giorni e quaranta notti.' },
    v16: { r: '7:16', en: 'The animals going in were male and female of every living thing, as God had commanded Noah. Then the LORD shut him in.', it: 'venivano maschio e femmina d’ogni specie, come Dio aveva comandato a Noè; poi il Signore lo chiuse dentro.' },
    v4: { r: '8:4', en: 'and on the seventeenth day of the seventh month the ark came to rest on the mountains of Ararat.', it: 'Nel settimo mese, il diciassettesimo giorno del mese, l’arca si fermò sulle montagne dell’Ararat.' },
    v11: { r: '8:11', en: 'When the dove returned to him in the evening, there in its beak was a freshly plucked olive leaf! Then Noah knew that the water had receded from the earth.', it: 'E la colomba tornò da lui verso sera; ed ecco, aveva nel becco una foglia fresca d’ulivo. Così Noè capì che le acque erano diminuite sopra la terra.' },
    v13: { r: '9:13', en: 'I have set my rainbow in the clouds, and it will be the sign of the covenant between me and the earth.', it: 'Io pongo il mio arco nella nuvola e servirà di segno del patto fra me e la terra.' }
  },
  scenes: [
    { key: 'walk', v: ['v9'],
      t: { en: 'A man who walked with God', it: 'Un uomo che camminava con Dio' },
      n: { en: 'Long ago the earth was full of violence, and people had become very wicked (Genesis 6:11–12). But Noah was different. God told Noah he was going to send a great flood, and that Noah must build an ark to keep his family and the animals safe (6:13–19). Noah had three sons: Shem, Ham and Japheth (6:10).',
           it: 'Tanto tempo fa la terra era piena di violenza e le persone erano diventate molto malvagie (Genesi 6:11-12). Ma Noè era diverso. Dio gli disse che avrebbe mandato un grande diluvio e che doveva costruire un’arca per salvare la sua famiglia e gli animali (6:13-19). Noè aveva tre figli: Sem, Cam e Iafet (6:10).' },
      art: () => B.SKY() + B.HILLS + ground + `<path d="M640 400 v-70 h120 v70z" fill="#d8b47c"/><path d="M630 332 h140 l-10 -14 h-120z" fill="#8a5a2b"/><rect x="690" y="360" width="22" height="40" fill="#5a3d22"/>` +
        B.bush(860, 440, 40) + B.bush(80, 470, 34) + `<g class="bob">${family(250, 470, 1.15)}</g>`,
      quiz: { q: { en: 'What were the names of Noah’s three sons?', it: 'Come si chiamavano i tre figli di Noè?' }, o: [{ en: 'Cain, Abel and Seth', it: 'Caino, Abele e Set' }, { en: 'Shem, Ham and Japheth', it: 'Sem, Cam e Iafet' }, { en: 'Peter, James and John', it: 'Pietro, Giacomo e Giovanni' }], a: 1 } },

    { key: 'build', task: 1, v: ['v14'], redrawOnDone: 0,
      t: { en: 'Building the ark', it: 'La costruzione dell’arca' },
      n: { en: 'God gave Noah exact measurements: 300 cubits long, 50 wide and 30 high, so about 135 metres long. It had a roof, an opening just below the roof, a door in its side and three decks (6:15–16). Noah did everything just as God commanded him (6:22). Tap the ark to help build it!',
           it: 'Dio diede a Noè misure precise: 300 cubiti di lunghezza, 50 di larghezza e 30 di altezza, cioè circa 135 metri di lunghezza. Aveva un tetto, un’apertura appena sotto il tetto, una porta sul fianco e tre piani (6:15-16). Noè fece tutto come Dio gli aveva comandato (6:22). Tocca l’arca per aiutare a costruirla!' },
      art: (d, a) => { a.data.stage = d ? 4 : 0;
        return B.SKY() + `<path d="M0 330 Q480 270 960 330 L960 540 L0 540Z" fill="url(#hB)" opacity=".8"/>` + ground + B.bush(60, 500, 36) + B.bush(900, 505, 40) +
          `<g id="arkg">${ark(ARKX, ARKY, a.data.stage)}</g>` +
          noah(130, 470, 1.15, { armR: 'M12 -66 Q26 -70 30 -86', over: '<path d="M28 -84 l10 -12" stroke="#6b4423" stroke-width="4"/><rect x="32" y="-102" width="14" height="8" rx="2" fill="#777" transform="rotate(40 39 -98)"/>' }) +
          P({ x: 830, y: 480, s: 1.05, tunic: '#5b7fa6', beard: 1 }) + P({ x: 880, y: 488, s: 1.05, tunic: '#a35b3a', hair: '#2a1a0c', beard: 1 }) +
          (d ? '' : `<g data-act="build" tabindex="0" role="button" aria-label="ark">${a.data.stage ? '' : '<circle class="ring" cx="480" cy="410" r="80" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="${ARKX - 10}" y="${ARKY - 120}" width="620" height="140" fill="transparent"/></g>`); },
      act: (el, a) => { if (a.st.done) return; a.data.stage++; a.$('#arkg').innerHTML = ark(ARKX, ARKY, a.data.stage); el.querySelector('.ring')?.remove();
        a.sfx('step'); a.fx('dust', 480, 410);
        const m = BUILD[a.data.stage - 1]; if (a.data.stage >= 4) { el.remove(); a.done(m); } else { a.toast(a.T(m), 1); a.renderTask(); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the ark to build', it: 'Tocca l’arca per costruirla' })}</span><span class="slots">${[0,1,2,3].map((i) => `<i class="${i < a.data.stage ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did God tell Noah to coat the ark with?', it: 'Con che cosa Dio disse a Noè di spalmare l’arca?' }, o: [{ en: 'Gold', it: 'Oro' }, { en: 'Paint', it: 'Vernice' }, { en: 'Pitch', it: 'Pece' }], a: 2 } },

    { key: 'animals', task: 1, v: ['v2', 'v3'],
      t: { en: 'Into the ark', it: 'Dentro l’arca' },
      n: { en: 'Noah was 600 years old when the flood came (7:6). Noah, his wife, his sons and their wives went into the ark, and the animals came to Noah, male and female (7:7–9). Look closely at the verses: for clean animals and birds, God asked for seven pairs! Tap each group of animals to lead them into the ark.',
           it: 'Noè aveva seicento anni quando venne il diluvio (7:6). Noè, sua moglie, i suoi figli e le loro mogli entrarono nell’arca, e gli animali vennero da Noè, maschio e femmina (7:7-9). Leggi bene i versetti: per gli animali puri e per gli uccelli Dio chiese sette paia! Tocca ogni gruppo di animali per farlo entrare nell’arca.' },
      art: (d, a) => { a.data.in = d ? 4 : 0; const door = [550, 382];
        const grp = (i, inner) => { const g = GROUPS[i]; return d ? '' : `<g class="tap" data-act="grp" data-drag="1" data-drop-x="${door[0]}" data-drop-y="${door[1]}" data-drop-r="220" data-g="${i}" tabindex="0" role="button" aria-label="${a.T(g.name)}" style="--dx:${door[0] - g.cx}px;--dy:${door[1] - g.cy}px">${inner}</g>`; };
        const sheep = Array.from({ length: 14 }, (_, i) => `<use href="#sheep" transform="translate(${650 + (i % 7) * 40 + (i > 6 ? 18 : 0)} ${478 + (i > 6 ? 34 : 0)}) scale(.75)"/>`).join('');
        const doves = Array.from({ length: 14 }, (_, i) => `<use href="#dove" transform="translate(${650 + (i % 7) * 34} ${180 + (i > 6 ? 36 : 0) + (i % 2) * 10}) scale(.9)"/>`).join('');
        return B.SKY() + ground + B.bush(910, 420, 36) + `<g>${ark(150, 420, 4)}</g><path d="M538 414 L600 460 L640 460 L566 414Z" fill="#8a5a2b"/>` +
          family(80, 470, .85, 40) +
          grp(0, `<rect x="630" y="440" width="300" height="90" fill="transparent"/>${sheep}`) +
          grp(1, `<rect x="270" y="455" width="140" height="70" fill="transparent"/><use href="#lion" x="300" y="512"/><use href="#lion" x="370" y="518"/>`) +
          grp(2, `<rect x="110" y="430" width="120" height="100" fill="transparent"/><use href="#camel" x="130" y="525"/><use href="#camel" x="190" y="520"/>`) +
          grp(3, `<rect x="630" y="150" width="270" height="100" fill="transparent"/>${doves}`); },
      act: (el, a) => { if (a.st.done || el.classList.contains('board')) return; el.classList.add('board'); el.blur(); a.data.in++;
        const kinds = ['sheep', 'lion', 'camel', 'dove']; a.sfx('animal', kinds[+el.dataset.g]); a.fx('sparkle', 550, 382);
        if (a.data.in >= 4) a.done({ en: 'Everyone is inside the ark!', it: 'Sono tutti dentro l’arca!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap or drag animals into the ark', it: 'Tocca o trascina gli animali nell’arca' })}</span><span class="slots">${[0,1,2,3].map((i) => `<i class="${i < a.data.in ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'How many pairs of each kind of clean animal did God tell Noah to take?', it: 'Quante paia di ogni specie di animali puri Dio disse a Noè di prendere?' }, o: [{ en: 'One pair', it: 'Un paio' }, { en: 'Seven pairs', it: 'Sette paia' }, { en: 'Ten pairs', it: 'Dieci paia' }], a: 1 } },

    { key: 'flood', task: 1, v: ['v12', 'v16'],
      t: { en: 'The flood', it: 'Il diluvio' },
      n: { en: 'When everyone was inside, the LORD shut Noah in (7:16). Then the springs of the great deep burst open and the floodgates of the heavens were opened (7:11). Tap the button to count the days of rain.',
           it: 'Quando tutti furono dentro, il Signore chiuse Noè nell’arca (7:16). Poi le fonti del grande abisso scoppiarono e le cateratte del cielo si aprirono (7:11). Tocca il pulsante per contare i giorni di pioggia.' },
      nDone: { en: 'The water rose above the highest mountains. Every living thing on land outside the ark died; only Noah and those with him in the ark were left. The water flooded the earth for 150 days (7:19–24).',
               it: 'Le acque salirono sopra i monti più alti. Ogni essere vivente sulla terra fuori dall’arca morì; rimase solo Noè e chi era con lui nell’arca. Le acque coprirono la terra per centocinquanta giorni (7:19-24).' },
      art: (d, a) => { a.data.days = d ? 40 : 0; const up = a.data.days * 3.5;
        return B.SKY({ sky: d ? 'dusk' : 'storm' }) + `<path d="M0 360 L120 250 L230 340 L360 220 L480 330 L620 240 L760 340 L880 260 L960 320 V540 H0Z" fill="#6b5a4a"/>` +
          `<g id="rise" style="transition:transform 1.2s ease;transform:translateY(-${up}px)"><g class="float">${ark(180, 418, 4)}</g>${B.waves(400, '#3f6f8f', '#2c5674')}</g>` +
          (d ? '' : `<g id="rainG">${B.rain(80)}</g>`); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'days') return; a.data.days += 10; a.$('#rise').style.transform = `translateY(-${a.data.days * 3.5}px)`;
        a.sfx('thunder'); a.fx('flash'); a.fx('splash', 480, 390);
        if (a.data.days >= 40) { a.$('#rainG')?.remove(); a.done({ en: '40 days and 40 nights. The rain stopped.', it: '40 giorni e 40 notti. La pioggia smise.' }); } else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="days">${a.T({ en: '+10 days', it: '+10 giorni' })}</button><span>${a.T({ en: `Day ${a.data.days} of rain`, it: `Giorno ${a.data.days} di pioggia` })}</span>`,
      quiz: { q: { en: 'How long did it rain?', it: 'Quanto tempo piovve?' }, o: [{ en: 'Seven days', it: 'Sette giorni' }, { en: 'Forty days and forty nights', it: 'Quaranta giorni e quaranta notti' }, { en: 'One whole year', it: 'Un anno intero' }], a: 1 } },

    { key: 'dove', task: 1, v: ['v4'], vDone: ['v11'],
      t: { en: 'The dove and the olive leaf', it: 'La colomba e la foglia d’ulivo' },
      n: { en: 'God remembered Noah and all the animals in the ark. He sent a wind, and the water began to go down (8:1). Tap the button to send out a bird from the window, just as Noah did.',
           it: 'Dio si ricordò di Noè e di tutti gli animali nell’arca. Fece soffiare un vento e le acque cominciarono a calare (8:1). Tocca il pulsante per far uscire un uccello dalla finestra, come fece Noè.' },
      art: (d, a) => { a.data.n = d ? 4 : 0; a.data.busy = false;
        return B.SKY({ sky: 'dawn', sunX: 160, sunY: 120 }) + `<path d="M40 470 L250 220 L420 470Z" fill="#9a8a76"/><path d="M215 262 L250 220 L285 262 L265 255 L250 265 L232 254Z" fill="#efe9df"/><path d="M110 470 L310 308 L340 302 L650 302 L690 310 L900 470Z" fill="#7a6a58"/>` +
          `<g transform="translate(330 304) scale(.55)">${ark(0, 0, 4)}</g>` + P({ x: 495, y: 300, s: .32, tunic: '#c9b48a', hair: '#eeeae2', beard: 2 }) +
          B.waves(440, '#4a86ad', '#3a6f93') + `<g id="birds"></g>` + (d ? `<g transform="translate(500 262)"><use href="#dove"/>${LEAF}</g>` : ''); },
      act: (el, a) => { if (a.st.done || a.data.busy || el.dataset.act !== 'bird') return;
        const b = BIRDS[a.data.n]; a.data.busy = true; a.sfx('whoosh');
        a.$('#birds').insertAdjacentHTML('beforeend', `<g transform="translate(500 262)"><g class="${b.cls}"><use href="#${b.use}"/>${b.leaf ? LEAF : ''}</g></g>`);
        a.data.n++; a.renderTask();
        setTimeout(() => { if (!a.still()) return; a.data.busy = false; a.sfx('animal', 'dove'); if (b.leaf) a.fx('sparkle', 500, 262); a.toast(a.T(b.msg), 1); if (a.data.n >= 4) a.done(); else a.renderTask(); }, b.cls === 'flyBack' ? 4100 : 2600); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="bird" ${a.data.busy ? 'disabled' : ''}>${a.T(a.data.n ? { en: 'Send the dove', it: 'Manda la colomba' } : { en: 'Send the raven', it: 'Manda il corvo' })}</button><span>${a.T({ en: 'Birds sent', it: 'Uccelli mandati' })}</span><span class="slots">${[0,1,2,3].map((i) => `<i class="${i < a.data.n ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did the dove bring back in its beak?', it: 'Che cosa riportò la colomba nel becco?' }, o: [{ en: 'A flower', it: 'Un fiore' }, { en: 'An olive leaf', it: 'Una foglia d’ulivo' }, { en: 'A little fish', it: 'Un pesciolino' }], a: 1 } },

    { key: 'rainbow', v: ['v13'],
      t: { en: 'The rainbow promise', it: 'La promessa dell’arcobaleno' },
      n: { en: 'Noah, his family and all the animals came out of the ark (8:18–19). Noah built an altar and worshipped the LORD (8:20). God made a covenant, a solemn promise: never again would a flood destroy all life on the earth (9:11). The rainbow is the sign of that promise.',
           it: 'Noè, la sua famiglia e tutti gli animali uscirono dall’arca (8:18-19). Noè costruì un altare e adorò il Signore (8:20). Dio fece un patto, una promessa solenne: mai più un diluvio avrebbe distrutto ogni vita sulla terra (9:11). L’«arco nella nuvola» è l’arcobaleno, il segno di quella promessa.' },
      art: () => B.SKY({ sunX: 860, sunY: 80 }) + `<g class="fadein" opacity=".8"><path d="M100 470 A380 380 0 0 1 860 470 L800 470 A320 320 0 0 0 160 470Z" fill="url(#bow)"/></g>` +
        `<path d="M560 420 Q760 300 960 380 V540 H560Z" fill="url(#hB)"/><g transform="translate(640 372) scale(.45)">${ark(0, 0, 4)}</g>` + ground +
        `<g><path d="M140 470 h70 l-8 -26 h-54z" fill="#9a8f80" stroke="#6b6155"/><g class="flicker"><path d="M160 444 q15 -30 30 0" fill="#f29a3f"/><path d="M168 444 q8 -18 16 0" fill="#f6d84a"/></g></g>` +
        `<g class="bob">${family(260, 490, 1, 44)}</g><use href="#sheep" x="700" y="500"/><use href="#sheep" x="760" y="512"/><use href="#lion" x="840" y="505"/><use href="#camel" x="620" y="520"/>`,
      quiz: { memory: 1, q: { en: '“I have set my ____ in the clouds, and it will be the sign of the covenant between me and the earth.”', it: '«Io pongo il mio ____ nella nuvola e servirà di segno del patto fra me e la terra».' }, o: [{ en: 'sun', it: 'sole' }, { en: 'star', it: 'stella' }, { en: 'rainbow', it: 'arco' }], a: 2 } }
  ],
  notes: {
    en: `<p><b>The ark’s shape.</b> Genesis 6:15 gives 300 × 50 × 30 cubits (roughly 135 × 22 × 13 m; cubits varied, so these figures are approximate). The game draws the ark as a long, box-like vessel with its length 10 times its height, as the text describes, rather than as a curved boat.</p>
<p><b>Cypress or gopher wood?</b> The Hebrew word in 6:14 is <i>gopher</i>, and nobody is certain which tree it means. The NIV translates it “cypress”; the Nuova Riveduta keeps “gofer”.</p>
<p><b>Pairs or seven pairs?</b> Genesis 6:19–20 speaks of two of every kind; 7:2–3 adds the detail of seven pairs of clean animals and of birds. The game follows both.</p>
<p><b>The flood.</b> The text says every living thing on land outside the ark died (7:21–23). The game shows rising water only and tells this in the narration.</p>
<p><b>Ararat.</b> 8:4 says the “mountains of Ararat”, a region, not one named peak.</p>`,
    it: `<p><b>La forma dell’arca.</b> Genesi 6:15 indica 300 × 50 × 30 cubiti (circa 135 × 22 × 13 m; il cubito variava, quindi le misure sono approssimative). Il gioco disegna l’arca come una grande cassa lunga dieci volte la sua altezza, come descrive il testo, non come una barca curva.</p>
<p><b>Cipresso o gofer?</b> La parola ebraica in 6:14 è <i>gofer</i> e non si sa con certezza di quale albero si tratti. La NIV traduce «cipresso»; la Nuova Riveduta mantiene «gofer».</p>
<p><b>Un paio o sette paia?</b> Genesi 6:19-20 parla di due di ogni specie; 7:2-3 aggiunge il dettaglio delle sette paia di animali puri e di uccelli. Il gioco segue entrambi.</p>
<p><b>Il diluvio.</b> Il testo dice che ogni essere vivente sulla terra fuori dall’arca morì (7:21-23). Il gioco mostra solo l’acqua che sale e lo racconta nella narrazione.</p>
<p><b>Ararat.</b> 8:4 dice «le montagne dell’Ararat», una regione, non una vetta precisa.</p>`
  },
  living: {
    title: { en: 'Theo and the Rainy-Day Umbrella', it: 'Teo e l’ombrello del giorno di pioggia' },
    verse: { en: 'Genesis 6:9; 9:13', it: 'Genesi 6:9; 9:13' },
    story: {
      en: '“Why bring a giant yellow umbrella when the sky is bright blue?” teased two classmates at recess. Theo shrugged—he also told his teacher the truth earlier when he accidentally cracked a ruler, even when nobody had seen him. At lunchtime, dark clouds suddenly burst over the playground and sent everyone dashing! Theo grinned and held his big yellow umbrella wide so those same two classmates stayed dry too. Like Noah in Genesis 6:9, walking faithfully with God means doing the right thing even when you stand out—and trusting his rainbow promise (9:13) that he always keeps his word.',
      it: '«Perché porti un ombrello giallo gigante con questo cielo blu?» scherzarono due compagni durante la ricreazione. Teo fece spallucce: quella mattina aveva anche detto la verità alla maestra su un righello rotto per sbaglio, anche se nessuno lo aveva visto. A pranzo, nuvole scure scoppiarono all’improvviso sul cortile facendo scappare tutti! Teo sorrise e aprì il suo grande ombrello giallo per riparare dalla pioggia proprio quei due compagni. Come Noè in Genesi 6:9, camminare con Dio significa fare ciò che è giusto anche quando si è diversi, confidando nella sua promessa dell’arcobaleno (9:13) che non viene mai meno.'
    },
    tryIt: {
      en: 'Do the honest, right thing today even when no one is looking, and share kindness with someone who teased you.',
      it: 'Fai la cosa giusta e onesta anche quando nessuno ti guarda, e condividi la gentilezza con chi ti ha preso in giro.'
    }
  }
});
}
