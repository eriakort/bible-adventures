/* Jonah — Jonah 1–4 */
{
const B = window.BA, P = B.person;
const jonah = (x, y, s, o = {}) => P({ x, y, s, tunic: '#6d8fb0', hair: '#3b2414', beard: 1, ...o });

function ship(x, y, o = {}) {
  const crates = o.crates || [];
  return `<path d="M${x} ${y - 40} V${y - 230}" stroke="#5a3d22" stroke-width="7"/>
  <path d="M${x - 6} ${y - 220} L${x - 110} ${y - 70} L${x - 6} ${y - 70}Z" fill="#efe6d2" stroke="#c9b892" stroke-width="2"/>
  <path d="M${x + 6} ${y - 200} L${x + 100} ${y - 70} L${x + 6} ${y - 70}Z" fill="#e6dcc4" stroke="#c9b892" stroke-width="2"/>
  ${(o.sailors || []).map(([dx, c]) => P({ x: x + dx, y: y - 38, s: .6, tunic: c, hair: '#2a1a0c', beard: 1 })).join('')}
  ${crates.map(([dx, i]) => `<g class="tap" data-act="crate" data-drag="1" data-drop-x="${x + (dx > 0 ? 220 : -220)}" data-drop-y="${y + 80}" data-drop-r="200" tabindex="0" role="button" aria-label="cargo" style="--dx:${dx > 0 ? 160 : -160}px"><rect x="${x + dx - 18}" y="${y - 74}" width="36" height="34" rx="3" fill="#a8743d" stroke="#6b4423" stroke-width="3"/><path d="M${x + dx - 18} ${y - 57} h36 M${x + dx} ${y - 74} v34" stroke="#6b4423" stroke-width="2"/></g>`).join('')}
  <path d="M${x - 170} ${y - 42} L${x + 170} ${y - 42} Q${x + 150} ${y} ${x + 105} ${y + 12} L${x - 115} ${y + 12} Q${x - 160} ${y} ${x - 170} ${y - 42}Z" fill="#7a5230" stroke="#4b3220" stroke-width="3"/>
  <path d="M${x - 160} ${y - 22} H${x + 158}" stroke="#5e3f25" stroke-width="2"/>
  ${o.sleeper ? `<rect x="${x + 40}" y="${y - 34}" width="70" height="30" rx="6" fill="#2a1d12"/><ellipse cx="${x + 78}" cy="${y - 13}" rx="22" ry="7" fill="#6d8fb0"/><circle cx="${x + 54}" cy="${y - 16}" r="7" fill="#c98b5b"/><path d="M${x + 60} ${y - 30} q6 -4 10 0 M${x + 66} ${y - 38} q5 -3 8 0" stroke="#fff" stroke-width="1.5" fill="none"/>` : ''}`;
}
const BIGFISH = `<g id="bigfish" data-egg="fish" style="cursor:pointer">
<path d="M-230 0 Q-180 -95 0 -100 Q140 -98 200 -30 L290 -105 Q268 0 290 105 L200 30 Q140 98 0 100 Q-180 95 -230 0Z" fill="#5b7f93"/>
<path d="M-220 10 Q-150 80 0 88 Q120 86 190 30 Q100 50 0 52 Q-140 50 -220 10Z" fill="#c9d6c9"/>
<path d="M-40 -97 Q20 -170 90 -91Z" fill="#46697c"/><path d="M-60 30 Q-20 85 34 40Z" fill="#46697c"/>
<g stroke="#4c7084" stroke-width="2" fill="none">${[-80, -40, 0, 40, 80, 120].map((x) => `<path d="M${x} -60 q14 12 0 24 M${x + 20} -30 q14 12 0 24 M${x} 0 q14 12 0 24"/>`).join('')}</g>
<path d="M-140 -62 Q-108 0 -140 62" stroke="#3a5868" stroke-width="6" fill="none"/>
<circle cx="-182" cy="-32" r="15" fill="#fff"/><circle cx="-186" cy="-32" r="7.5" fill="#1a1a1a"/>
<path d="M-230 0 Q-205 16 -172 12" stroke="#2e4652" stroke-width="5" fill="none"/></g>`;
const UNDER = `<rect width="960" height="540" fill="url(#deep)"/><g opacity=".12" fill="#fff"><path d="M120 0 L220 0 L80 540 L0 540Z"/><path d="M480 0 L540 0 L420 540 L360 540Z"/><path d="M780 0 L860 0 L760 540 L700 540Z"/></g>
<path d="M0 500 Q240 470 480 500 T960 495 V540 H0Z" fill="#6b5a40"/>
<g stroke="#3f7a3a" stroke-width="8" fill="none" stroke-linecap="round" class="shim"><path d="M80 520 q20 -40 0 -80 q-20 -40 0 -80"/><path d="M110 520 q-20 -30 0 -60"/><path d="M860 520 q20 -50 0 -100 q-20 -40 0 -70"/><path d="M900 520 q-16 -30 0 -60"/></g>
${[[200, 480], [520, 500], [700, 470], [820, 500]].map(([x, y], i) => `<circle class="bubble" style="animation-delay:${i * .9}s" cx="${x}" cy="${y}" r="${5 + i}" fill="none" stroke="#cfe8f7" stroke-width="2"/>`).join('')}`;
const PEOPLE = [
  { x: 190, tunic: '#b84a3a', beard: 1 }, { x: 290, tunic: '#d8a73c', veil: '#3d6fa0', robe: 1 }, { x: 390, tunic: '#3d6fa0', beard: 1 },
  { x: 560, tunic: '#8f2d2d', beard: 2, king: 1 }, { x: 670, tunic: '#4f8a6a', veil: '#c9774a', robe: 1 }, { x: 770, tunic: '#c9774a', beard: 1 }
];
const CROWN = '<path d="M-12 -98 L-12 -112 L-6 -106 L0 -114 L6 -106 L12 -112 L12 -98Z" fill="#e0b23c"/>';
const person = (p, sack) => P({ x: p.x, y: 470, s: 1.25, tunic: sack ? '#6f5f48' : p.tunic, robe: sack ? 1 : p.robe, veil: p.veil && (sack ? '#5e503c' : p.veil), beard: p.beard, hair: '#2a1a0c',
  over: (p.king && !sack ? CROWN : '') + (sack ? '<path d="M-14 -60 l28 8 M-16 -40 l32 6 M-17 -22 l34 4" stroke="#54462f" stroke-width="2"/>' : '') });
const CITY = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-130 h900 V0Z" fill="#c79a62"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 30}" y="-144" width="18" height="14" fill="#c79a62"/>`).join('')}
${[60, 300, 600, 840].map((t) => `<rect x="${t - 30}" y="-180" width="60" height="180" fill="#b98a52"/>${[0, 1, 2].map((j) => `<rect x="${t - 30 + j * 24}" y="-194" width="12" height="14" fill="#b98a52"/>`).join('')}`).join('')}
<path d="M420 0 V-80 Q450 -112 480 -80 V0Z" fill="#5a3d22"/><path d="M0 -60 h900" stroke="#a87a45" stroke-width="3"/></g>`;

B.register({
  id: 'jonah',
  title: { en: 'Jonah and the Great Fish', it: 'Giona e il gran pesce' },
  ref: { en: 'Jonah 1–4', it: 'Giona 1-4' },
  book: { en: 'Jonah ', it: 'Giona ' },
  defs: `<defs>${BIGFISH}</defs>`,
  V: {
    flee: { r: '1:3', en: 'But Jonah ran away from the LORD and headed for Tarshish. He went down to Joppa, where he found a ship bound for that port. After paying the fare, he went aboard and sailed for Tarshish to flee from the LORD.', it: 'Ma Giona si mise in viaggio per fuggire a Tarsis, lontano dalla presenza del Signore. Scese a Iafo, dove trovò una nave diretta a Tarsis e, pagato il prezzo del suo viaggio, si imbarcò per andare con loro a Tarsis, lontano dalla presenza del Signore.' },
    fish: { r: { en: '1:17', it: '2:1' }, en: 'Now the LORD provided a huge fish to swallow Jonah, and Jonah was in the belly of the fish three days and three nights.', it: 'Il Signore fece venire un gran pesce per inghiottire Giona. Giona rimase nel ventre del pesce tre giorni e tre notti.' },
    land: { r: { en: '2:10', it: '2:11' }, en: 'And the LORD commanded the fish, and it vomited Jonah onto dry land.', it: 'E il Signore diede ordine al pesce, e il pesce vomitò Giona sulla terraferma.' },
    salv: { r: { en: '2:9b', it: '2:10b' }, en: '…I will say, “Salvation comes from the LORD.”', it: '…La salvezza viene dal Signore.' },
    nin5: { r: '3:5', en: 'The Ninevites believed God. A fast was proclaimed, and all of them, from the greatest to the least, put on sackcloth.', it: 'I Niniviti credettero a Dio, proclamarono un digiuno e si vestirono di sacchi, tutti, dal più grande al più piccolo.' },
    nin10: { r: '3:10', en: 'When God saw what they did and how they turned from their evil ways, he relented and did not bring on them the destruction he had threatened.', it: 'Dio vide ciò che facevano, vide che si convertivano dalla loro malvagità e si pentì del male che aveva minacciato di fare loro; e non lo fece.' }
  },
  scenes: [
    { key: 'run', v: ['flee'],
      t: { en: 'Running away', it: 'In fuga' },
      n: { en: 'God told Jonah to go to the great city of Nineveh and preach against it, because its wickedness had come up before him (Jonah 1:1–2). But Jonah did the opposite.',
           it: 'Dio disse a Giona di andare a Ninive, la grande città, e di predicare contro di essa, perché la sua malvagità era salita fino a lui (Giona 1:1-2). Ma Giona fece il contrario.' },
      art: () => B.SKY({ far: false }) + `<rect y="330" width="960" height="210" fill="url(#sea)"/>` + B.waves(360, '#4a8fbd', '#3a7aa8') +
        `<path d="M0 300 L60 240 h80 l20 60z M120 300 v-50 h70 v50z" fill="#efe6d6"/><path d="M0 330 h360 v40 H0z" fill="#d6b27a"/><path d="M0 300 h360 v30 H0z" fill="#e6d2a8"/>` +
        `<rect x="300" y="400" width="300" height="18" fill="#8a5a2b"/>${[320, 400, 480, 560].map((x) => `<rect x="${x}" y="418" width="10" height="60" fill="#5a3d22"/>`).join('')}` +
        `<g class="float">${ship(720, 430, { sailors: [[-60, '#9b3b2a'], [60, '#3d6fa0']] })}</g>` + `<g class="bob">${jonah(470, 402, 1.05, { over: '<path d="M-12 -70 L16 -40" stroke="#6b4423" stroke-width="2.5"/><ellipse cx="22" cy="-36" rx="11" ry="9" fill="#8b5a2b"/>' })}</g>`,
      quiz: { q: { en: 'Where did God tell Jonah to go?', it: 'Dove disse Dio a Giona di andare?' }, o: [{ en: 'Tarshish', it: 'Tarsis' }, { en: 'Nineveh', it: 'Ninive' }, { en: 'Joppa', it: 'Iafo' }], a: 1 } },

    { key: 'storm', task: 1,
      t: { en: 'The great storm', it: 'La grande tempesta' },
      n: { en: 'The LORD sent a great wind on the sea, and the storm was so violent that the ship threatened to break up. The sailors were afraid; each cried out to his own god, and they threw the cargo into the sea to make the ship lighter. But Jonah had gone below deck and was fast asleep (1:4–5). Tap the cargo to throw it overboard!',
           it: 'Il Signore scatenò un forte vento sul mare e la tempesta era così violenta che la nave stava per sfasciarsi. I marinai ebbero paura; ognuno gridava al proprio dio e gettarono in mare il carico per alleggerire la nave. Giona invece era sceso nel fondo della nave e dormiva profondamente (1:4-5). Tocca il carico per gettarlo in mare!' },
      nDone: { en: 'The storm only grew worse. The sailors cast lots, and the lot fell on Jonah. Jonah told them to throw him into the sea. They tried to row back to land first, but they couldn’t. When they threw Jonah overboard, the sea grew calm (1:7–15).',
               it: 'La tempesta peggiorava. I marinai tirarono a sorte e la sorte cadde su Giona. Giona disse di gettarlo in mare. Prima provarono a remare verso terra, ma non ci riuscirono. Quando gettarono Giona in mare, il mare si calmò (1:7-15).' },
      art: (d, a) => { a.data.c = d ? 3 : 0;
        return B.SKY({ sky: 'storm', far: false }) + `<rect y="300" width="960" height="240" fill="url(#stormsea)"/>` + (d ? '' : B.rain(90)) +
          `<g class="${d ? 'float' : 'rock'}">${ship(480, 400, { sleeper: 1, sailors: [[-120, '#9b3b2a'], [-40, '#3d6fa0'], [110, '#c9774a']], crates: d ? [] : [[-80, 0], [30, 1], [70, 2]] })}</g>` +
          B.waves(400, '#2f5a73', '#244a60'); },
      act: (el, a) => { if (a.st.done || el.classList.contains('overboard')) return; el.classList.add('overboard'); el.blur(); a.data.c++;
        a.sfx('splash'); a.fx('splash', el);
        if (a.data.c >= 3) setTimeout(() => { if (a.still()) a.done({ en: 'The cargo is gone, but the storm is still raging!', it: 'Il carico è in mare, ma la tempesta infuria ancora!' }); }, 700); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap or drag cargo into the sea', it: 'Tocca o trascina il carico in mare' })}</span><span class="slots">${[0,1,2].map((i) => `<i class="${i < a.data.c ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What was Jonah doing during the storm?', it: 'Che cosa faceva Giona durante la tempesta?' }, o: [{ en: 'Steering the ship', it: 'Guidava la nave' }, { en: 'Sleeping below deck', it: 'Dormiva nel fondo della nave' }, { en: 'Fishing', it: 'Pescava' }], a: 1 } },

    { key: 'fish', v: ['fish'],
      t: { en: 'A huge fish', it: 'Un gran pesce' },
      n: { en: 'Jonah sank down into the sea. But God had a plan to save him. Read the verse carefully: what does it say swallowed Jonah?',
           it: 'Giona sprofondò nel mare. Ma Dio aveva un piano per salvarlo. Leggi bene il versetto: che cosa inghiottì Giona?' },
      art: () => UNDER + `<g class="swim"><use href="#bigfish" transform="translate(560 300) scale(.95)"/></g>` +
        `<g transform="rotate(-30 250 250)">${jonah(250, 300, .9)}</g>`,
      quiz: { q: { en: 'What does the Bible say swallowed Jonah?', it: 'Secondo la Bibbia, che cosa inghiottì Giona?' }, o: [{ en: 'A whale', it: 'Una balena' }, { en: 'A huge fish', it: 'Un gran pesce' }, { en: 'A shark', it: 'Uno squalo' }], a: 1,
        hint: { en: 'Look closely at the verse: it says “a huge fish”. The Bible doesn’t say what kind.', it: 'Leggi bene il versetto: dice «un gran pesce». La Bibbia non dice di che tipo.' } } },

    { key: 'pray', task: 1, v: [], vDone: ['land'], redrawOnDone: 1,
      t: { en: 'Jonah prays', it: 'Giona prega' },
      n: { en: 'From inside the fish, Jonah prayed to the LORD his God. He thanked God for saving him from the deep (Jonah 2). Tap the button to count the days and nights.',
           it: 'Dal ventre del pesce, Giona pregò il Signore suo Dio. Lo ringraziò per averlo salvato dagli abissi (Giona 2). Tocca il pulsante per contare i giorni e le notti.' },
      art: (d, a) => { a.data.n = d ? 3 : 0;
        return B.SKY({ sky: d ? 'sky' : 'dawn' }) + `<rect y="300" width="960" height="240" fill="url(#sea)"/>` +
          (d ? `<g class="fadein"><use href="#bigfish" transform="translate(260 430) scale(.5) scale(-1 1)"/></g>` :
            `<g class="swim"><use href="#bigfish" transform="translate(460 400) scale(.6)"/></g><g transform="translate(410 400) scale(.6)" opacity=".9"><ellipse rx="34" ry="26" fill="#2c3a44"/>${B.kneel({ x: 8, y: 20, s: .45, tunic: '#6d8fb0', hair: '#3b2414' })}</g>`) +
          B.waves(318, 'rgba(90,150,190,.55)', 'rgba(60,120,170,.45)') +
          `<path d="M660 540 Q720 340 960 310 V540Z" fill="#e8cf98"/><path d="M740 540 Q790 390 960 360 V540Z" fill="#ddbf80"/>` + B.bush(910, 335, 30) +
          (d ? jonah(830, 440, 1.1, { armR: 'M12 -66 Q26 -80 28 -100', armL: 'M-12 -66 Q-26 -80 -28 -100' }) : ''); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'day') return; a.data.n++; a.sfx('tap');
        if (a.data.n >= 3) { a.sfx('splash'); a.done({ en: 'Three days and three nights!', it: 'Tre giorni e tre notti!' }); } else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="day">${a.T({ en: '+1 day and night', it: '+1 giorno e notte' })}</button><span class="slots">${[0,1,2].map((i) => `<i class="${i < a.data.n ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'How long was Jonah inside the fish?', it: 'Quanto tempo rimase Giona nel ventre del pesce?' }, o: [{ en: 'One hour', it: 'Un’ora' }, { en: 'Three days and three nights', it: 'Tre giorni e tre notti' }, { en: 'Forty days', it: 'Quaranta giorni' }], a: 1 } },

    { key: 'nineveh', task: 1, v: ['nin5'], vDone: ['nin10'],
      t: { en: 'Nineveh listens', it: 'Ninive ascolta' },
      n: { en: 'The word of the LORD came to Jonah a second time. This time Jonah obeyed and went to Nineveh (3:1–3). He warned that in forty days the city would be overthrown (3:4). Even the king took off his royal robes, put on sackcloth and sat down in the dust (3:6). Tap each person to show how they turned to God.',
           it: 'La parola del Signore fu rivolta a Giona una seconda volta. Questa volta Giona ubbidì e andò a Ninive (3:1-3). Annunciò che entro quaranta giorni la città sarebbe stata distrutta (3:4). Perfino il re si tolse il mantello regale, si coprì di sacco e si sedette sulla cenere (3:6). Tocca ogni persona per mostrare come si rivolsero a Dio.' },
      art: (d, a) => { a.data.n = d ? 6 : 0;
        return B.SKY() + CITY(30, 400, 1) + `<path d="M0 400 H960 V540 H0Z" fill="url(#fl)"/>` + jonah(80, 470, 1.15, { armR: 'M12 -66 Q26 -76 30 -92' }) +
          PEOPLE.map((p, i) => `<g data-act="pp" data-i="${i}" tabindex="0" role="button" aria-label="person"><rect x="${p.x - 30}" y="330" width="60" height="150" fill="transparent"/>${person(p, d)}</g>`).join(''); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'pp' || el.dataset.sack) return; el.dataset.sack = 1; const p = PEOPLE[+el.dataset.i];
        el.innerHTML = `<rect x="${p.x - 30}" y="330" width="60" height="150" fill="transparent"/>${person(p, 1)}`; a.data.n++; a.sfx('step'); a.fx('sparkle', p.x, 420);
        if (a.data.n >= 6) a.done({ en: 'From the greatest to the least, they all turned to God!', it: 'Dal più grande al più piccolo, tutti si rivolsero a Dio!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'People in sackcloth', it: 'Persone vestite di sacco' })}</span><span class="slots">${[0,1,2,3,4,5].map((i) => `<i class="${i < a.data.n ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did the people of Nineveh do when they heard God’s warning?', it: 'Che cosa fecero gli abitanti di Ninive quando sentirono l’avvertimento di Dio?' }, o: [{ en: 'They laughed at Jonah', it: 'Risero di Giona' }, { en: 'They sailed away to Tarshish', it: 'Fuggirono a Tarsis' }, { en: 'They believed God, fasted and put on sackcloth', it: 'Credettero a Dio, digiunarono e si vestirono di sacco' }], a: 2 } },

    { key: 'plant', v: ['salv'],
      t: { en: 'God’s great kindness', it: 'La grande bontà di Dio' },
      n: { en: 'Jonah was angry that God had been kind to Nineveh (4:1–2). He sat down east of the city to see what would happen. God made a leafy plant grow to give him shade, then sent a worm, and the plant withered (4:5–7). God asked Jonah: you cared about a plant, so shouldn’t I care about this great city, with more than 120,000 people and many animals too? (4:10–11)',
           it: 'Giona si arrabbiò perché Dio era stato buono con Ninive (4:1-2). Si sedette a oriente della città per vedere che cosa sarebbe successo. Dio fece crescere una pianta per fargli ombra, poi mandò un verme e la pianta seccò (4:5-7). Dio chiese a Giona: tu hai avuto pietà di una pianta; e io non dovrei avere pietà di questa grande città, con più di centoventimila persone e anche molti animali? (4:10-11)' },
      art: () => B.SKY({ sunX: 800, sunY: 80 }) + CITY(520, 380, .45) + `<path d="M0 380 Q480 350 960 380 V540 H0Z" fill="url(#fl)"/>` +
        `<path d="M150 470 L170 300 M330 470 L310 300 M160 300 H320" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><path d="M150 300 Q240 270 330 300 L320 314 Q240 290 160 314Z" fill="#d8c7a0"/>` +
        `<g class="bob"><path d="M330 470 Q350 380 300 330" stroke="#4d7426" stroke-width="7" fill="none"/>${[[300, 330], [330, 360], [345, 400], [290, 350], [355, 340]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="16" fill="#6c9a3a" transform="rotate(-20 ${x} ${y})"/>`).join('')}</g>` +
        jonah(240, 475, 1.25, { armL: 'M-12 -66 Q-24 -60 -18 -46' }) + `<use href="#sheep" x="640" y="470"/><use href="#sheep" x="700" y="490"/>`,
      quiz: { memory: 1, q: { en: '“I will say, ‘Salvation comes from the ____.’”', it: '«La salvezza viene dal ____».' }, o: [{ en: 'sea', it: 'mare' }, { en: 'king', it: 're' }, { en: 'LORD', it: 'Signore' }], a: 2 } }
  ],
  notes: {
    en: `<p><b>Fish or whale?</b> The Hebrew of Jonah says “a great fish” and doesn’t name the kind. Older English Bibles used “whale” in Matthew 12:40, where the Greek word means a large sea creature. The game draws a huge fish, as the text says, and the question invites children to read carefully.</p>
<p><b>Different verse numbers.</b> English Bibles number the fish verse Jonah 1:17; Italian Bibles, following the Hebrew, number it 2:1. So the verses of Jonah 2 are one number higher in Italian. The game shows each language’s own numbers.</p>
<p><b>What the game doesn’t show.</b> Jonah being thrown into the sea is told in the narration but not shown.</p>
<p><b>The ending.</b> The book of Jonah ends with God’s question (4:10–11), with no answer from Jonah. It’s a good question to talk about together.</p>`,
    it: `<p><b>Pesce o balena?</b> Il testo ebraico di Giona dice «un gran pesce» e non specifica di che tipo. Alcune vecchie traduzioni usavano «balena» in Matteo 12:40, dove la parola greca indica un grande animale marino. Il gioco disegna un grande pesce, come dice il testo, e la domanda invita i bambini a leggere con attenzione.</p>
<p><b>Numeri dei versetti diversi.</b> Le Bibbie inglesi numerano il versetto del pesce Giona 1:17; le Bibbie italiane, seguendo l’ebraico, lo numerano 2:1. Per questo i versetti di Giona 2 in italiano hanno un numero in più. Il gioco mostra i numeri di ciascuna lingua.</p>
<p><b>Cosa il gioco non mostra.</b> Il momento in cui Giona viene gettato in mare è raccontato ma non mostrato.</p>
<p><b>Il finale.</b> Il libro di Giona termina con la domanda di Dio (4:10-11), senza una risposta di Giona. È una bella domanda di cui parlare insieme.</p>`
  },
  living: {
    title: { en: 'Zoe’s Missed Turn—and Second Chance', it: 'La fuga di Zoe e la seconda occasione' },
    verse: { en: 'Jonah 2:9; 3:10', it: 'Giona 2:10; 3:10' },
    story: {
      en: 'When Zoe kicked her soccer ball straight into Mr. Rossi’s geranium pot, she hid behind the garden shed instead of knocking on his door—just like Jonah hopping a boat away from Nineveh! Squished beside a spiderweb, Zoe felt her tummy twist tighter until she finally prayed, “Sorry, Lord, please make me brave enough to obey.” Stepping out with a dustpan and broom, she knocked, apologized, and offered to sweep the porch. Mr. Rossi grinned, handed her a cold lemonade, and forgave her! Just as God saved Jonah and showed mercy to Nineveh (3:10), he loves giving second chances when we turn back to him.',
      it: 'Quando il pallone di Zoe colpì in pieno i gerani del signor Rossi, invece di suonare il campanello lei si nascose dietro la casetta degli attrezzi, proprio come Giona che fuggì sulla nave lontano da Ninive! Seduta lì tra le ragnatele, sentiva un nodo allo stomaco finché pregò: «Scusa Signore, dammi il coraggio di fare la cosa giusta». Presa la scopa, bussò alla porta, chiese scusa e aiutò a spazzare il vialetto. Il signor Rossi sorrise, le offrì una limonata fresca e la perdonò subito! Come Dio salvò Giona e usò bontà verso Ninive (3:10), così ama donare sempre una seconda possibilità.'
    },
    tryIt: {
      en: 'Stop running from a chore or an apology today—pray, face it bravely, and accept God’s fresh start.',
      it: 'Smetti di scappare da una scusa o da un impegno: prega, affrontalo con coraggio e accogli il nuovo inizio che Dio ti dà.'
    }
  }
});
}
