/* Joseph — Genesis 37–50 */
{
const B = window.BA, P = B.person;
const jacob = (x, y, s, o = {}) => P({ x, y, s, tunic: '#7a5a3a', hair: '#eeeae2', beard: 2, robe: 1, ...o });
const ROBE = '<path d="M-18 -5 Q-22 -58 -12 -72 L12 -72 Q22 -58 18 -5 Z" fill="#efe0b8"/><path d="M-19 -42 h38" stroke="#b8402e" stroke-width="5"/><path d="M-20 -28 h40" stroke="#2f5d9a" stroke-width="5"/><path d="M-20 -14 h40" stroke="#d4a72c" stroke-width="5"/><path d="M-12 -70 Q-22 -56 -22 -44 M12 -70 Q22 -56 22 -44" stroke="#b8402e" stroke-width="9" stroke-linecap="round" fill="none"/>';
const joseph = (x, y, s, o = {}) => P({ x, y, s, tunic: '#c9b48a', hair: '#4a2a14', skin: '#c98b5b', ...o, over: (o.robe2 ? ROBE : '') + (o.over || '') });
/* As ruler of Egypt: clean-shaven (41:14), fine linen, gold chain and signet ring (41:42) */
const egJoseph = (x, y, s, o = {}) => P({ x, y, s, tunic: '#f4f1e6', hair: '#1e1408', skin: '#c98b5b', robe: 1, ...o,
  over: '<path d="M-13 -72 Q0 -60 13 -72" stroke="#e0b23c" stroke-width="6" fill="none"/><circle cy="-62" r="3" fill="#e0b23c"/>' + (o.over || '') });
const pharaoh = (x, y, s) => P({ x, y, s, tunic: '#f4f1e6', robe: 1, skin: '#b57a4c',
  over: '<path d="M-15 -86 Q-16 -104 0 -104 Q16 -104 15 -86 L20 -64 L12 -66 L11 -84 L-11 -84 L-12 -66 L-20 -64Z" fill="#2f5d9a"/><path d="M-15 -96 h30 M-17 -86 h34 M-18 -76 h6 M12 -76 h6" stroke="#e0b23c" stroke-width="3"/><path d="M-14 -72 Q0 -58 14 -72" stroke="#e0b23c" stroke-width="7" fill="none"/><path d="M-2 -76 v8 h4 v-8z" fill="#3a2a1a"/>' });
const BRO = ['#5b7fa6', '#a35b3a', '#6a7a3a', '#8a5a7a', '#3f6f8a', '#b87a3a'];
const brothers = (x, y, n, s = 1, gap = 46, o = {}) => BRO.slice(0, n).map((c, i) => P({ x: x + i * gap, y: y + (i % 2) * 6, s, tunic: c, hair: ['#2a1a0c', '#3b2414', '#5a3418'][i % 3], beard: 1, ...o })).join('');
const EGYPT = `<rect width="960" height="540" fill="url(#sky)"/><circle cx="830" cy="92" r="42" fill="#ffe08a"/>
<path d="M560 330 L660 200 L760 330Z" fill="#e2c48a"/><path d="M660 200 L760 330 L700 330Z" fill="#c9a56a"/><path d="M720 330 L790 240 L860 330Z" fill="#e2c48a"/><path d="M790 240 L860 330 L820 330Z" fill="#c9a56a"/>
<path d="M0 320 H960 V540 H0Z" fill="#e6c88e"/><path d="M0 360 Q480 340 960 370 V400 Q480 372 0 392Z" fill="#3f88b8"/>
${[[60, 350], [130, 340], [420, 345], [900, 352]].map(([x, y]) => `<path d="M${x} ${y} q4 -50 -6 -80" stroke="#7a5230" stroke-width="6" fill="none"/><path d="M${x - 6} ${y - 80} q-30 -6 -44 14 M${x - 6} ${y - 80} q30 -10 44 8 M${x - 6} ${y - 80} q-18 -24 -40 -18 M${x - 6} ${y - 80} q20 -24 40 -16" stroke="#4d7426" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}`;
const COW = `<g id="cow"><ellipse cy="-34" rx="30" ry="16" fill="currentColor"/><ellipse cx="30" cy="-42" rx="11" ry="9" fill="currentColor"/><path d="M26 -50 l-4 -8 M36 -50 l4 -8" stroke="#eee" stroke-width="3"/><path d="M-20 -22v22M-8 -22v22M10 -22v22M20 -22v22" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="-44" r="1.6" fill="#222"/></g>`;

B.register({
  id: 'joseph',
  title: { en: 'Joseph and His Brothers', it: 'Giuseppe e i suoi fratelli' },
  ref: { en: 'Genesis 37–50', it: 'Genesi 37-50' },
  book: { en: 'Genesis ', it: 'Genesi ' },
  defs: `<defs>${COW}</defs>`,
  V: {
    j3: { r: '37:3', en: 'Now Israel loved Joseph more than any of his other sons, because he had been born to him in his old age; and he made an ornate robe for him.', it: 'Israele amava Giuseppe più di tutti gli altri suoi figli, perché era il figlio della sua vecchiaia; e gli fece una veste lunga con le maniche.' },
    j9: { r: '37:9', en: 'Then he had another dream, and he told it to his brothers. ‘Listen,’ he said, ‘I had another dream, and this time the sun and moon and eleven stars were bowing down to me.’', it: 'Egli fece ancora un altro sogno e lo raccontò ai suoi fratelli, dicendo: «Ho fatto un altro sogno! Il sole, la luna e undici stelle s’inchinavano davanti a me».' },
    j28: { r: '37:28', en: 'So when the Midianite merchants came by, his brothers pulled Joseph up out of the cistern and sold him for twenty shekels of silver to the Ishmaelites, who took him to Egypt.', it: 'Come quei mercanti madianiti passavano, essi tirarono su Giuseppe, lo fecero salire dalla cisterna, e lo vendettero per venti sicli d’argento a quegli Ismaeliti. Questi condussero Giuseppe in Egitto.' },
    j16: { r: '41:16', en: '‘I cannot do it,’ Joseph replied to Pharaoh, ‘but God will give Pharaoh the answer he desires.’', it: 'Giuseppe rispose al faraone dicendo: «Non sono io, ma sarà Dio che darà al faraone una risposta favorevole».' },
    j41: { r: '41:41', en: 'So Pharaoh said to Joseph, ‘I hereby put you in charge of the whole land of Egypt.’', it: 'Il faraone disse ancora a Giuseppe: «Vedi, io ti do potere su tutto il paese d’Egitto».' },
    j4: { r: '45:4', en: 'Then Joseph said to his brothers, ‘Come close to me.’ When they had done so, he said, ‘I am your brother Joseph, the one you sold into Egypt!', it: 'Giuseppe disse ai suoi fratelli: «Vi prego, avvicinatevi a me!» Quelli s’avvicinarono ed egli disse: «Io sono Giuseppe, vostro fratello, che voi vendeste perché fosse portato in Egitto.' },
    j5: { r: '45:5', en: 'And now, do not be distressed and do not be angry with yourselves for selling me here, because it was to save lives that God sent me ahead of you.', it: 'Ma ora non vi rattristate, né vi dispiaccia di avermi venduto perché io fossi portato qui; poiché Dio mi ha mandato qui prima di voi per conservarvi in vita.' },
    j20: { r: '50:20', en: 'You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives.', it: 'Voi avevate pensato del male contro di me, ma Dio ha pensato di convertirlo in bene per compiere quello che oggi avviene: per conservare in vita un popolo numeroso.' }
  },
  scenes: [
    { key: 'robe', task: 1, v: ['j3'], redrawOnDone: 1,
      t: { en: 'The ornate robe', it: 'La veste con le maniche' },
      n: { en: 'Jacob, who was also called Israel, had twelve sons. Joseph was seventeen and looked after the flocks with his brothers (Genesis 37:2). Tap the robe to give it to Joseph.',
           it: 'Giacobbe, chiamato anche Israele, aveva dodici figli. Giuseppe aveva diciassette anni e pascolava il gregge con i suoi fratelli (Genesi 37:2). Tocca la veste per darla a Giuseppe.' },
      nDone: { en: 'When his brothers saw that their father loved Joseph more than any of them, they hated him and could not say a kind word to him (37:4).', it: 'I suoi fratelli, vedendo che il padre lo amava più di tutti loro, lo odiavano e non potevano parlargli amichevolmente (37:4).' },
      art: (d) => B.SKY() + B.HILLS + B.FLOOR + B.tent(820, 410, '#d9c79f') + `<use href="#sheep" x="560" y="440"/><use href="#sheep" x="610" y="452"/>` +
        jacob(250, 480, 1.3, { armR: 'M12 -66 Q26 -60 32 -54' }) + joseph(380, 486, 1.25, { robe: d ? 1 : 0, robe2: d }) + brothers(560, 494, 4, 1.15, 52, { armL: 'M-12 -66 Q-4 -56 6 -52', armR: 'M12 -66 Q4 -56 -6 -52' }) +
        (d ? '' : `<g data-act="robe" data-drag="1" data-drop-x="380" data-drop-y="430" data-drop-r="150" tabindex="0" role="button" aria-label="robe"><circle class="ring" cx="310" cy="360" r="60" fill="none" stroke="#fff" stroke-width="4"/><g transform="translate(310 408) scale(1.1)">${ROBE}</g></g>`),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'robe') { a.fx('sparkle', 380, 420); a.done({ en: 'An ornate robe for Joseph!', it: 'Una veste con le maniche per Giuseppe!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the robe', it: 'Tocca la veste' })}</span>`,
      quiz: { q: { en: 'Who made the ornate robe for Joseph?', it: 'Chi fece a Giuseppe la veste con le maniche?' }, o: [{ en: 'His father Israel (Jacob)', it: 'Suo padre Israele (Giacobbe)' }, { en: 'Pharaoh', it: 'Il faraone' }, { en: 'His brothers', it: 'I suoi fratelli' }], a: 0 } },

    { key: 'dreams', task: 1, v: ['j9'],
      t: { en: 'Joseph’s dreams', it: 'I sogni di Giuseppe' },
      n: { en: 'Joseph had two dreams and told them to his family. Tap the button to see each dream.',
           it: 'Giuseppe fece due sogni e li raccontò alla sua famiglia. Tocca il pulsante per vedere ogni sogno.' },
      nDone: { en: 'His brothers were jealous of him, but his father kept the matter in mind (37:11).', it: 'I suoi fratelli lo invidiavano, ma suo padre serbò dentro di sé queste parole (37:11).' },
      art: (d, a) => { const k = d ? 2 : (a.st.k || 0);
        return B.SKY({ sky: 'night', far: false }) + `<path d="M0 420 Q480 380 960 420 V540 H0Z" fill="#3a3f5a"/>` + B.tent(160, 430, '#6b6a80') +
          `<g transform="translate(300 470)"><ellipse cx="40" cy="-8" rx="60" ry="12" fill="#5a4a3a"/><ellipse cx="44" cy="-18" rx="44" ry="12" fill="#efe0b8"/><circle cx="-6" cy="-24" r="12" fill="#c98b5b"/><path d="M-18 -26 Q-10 -40 4 -32" fill="#4a2a14"/></g>` +
          `<g opacity=".9"><circle cx="330" cy="400" r="8" fill="#fff"/><circle cx="360" cy="360" r="14" fill="#fff"/><ellipse cx="640" cy="200" rx="290" ry="150" fill="#f6f1e2"/></g><g id="dream">${dream(k)}</g>`; },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'dream') return; a.st.k = (a.st.k || 0) + 1; a.$('#dream').innerHTML = dream(a.st.k); a.sfx('sparkle'); a.fx('sparkle', 640, 200);
        const m = a.st.k === 1 ? { en: 'Dream 1: his brothers’ sheaves of grain bowed down to his sheaf (37:7).', it: 'Sogno 1: i covoni dei fratelli si inchinavano davanti al suo covone (37:7).' } : { en: 'Dream 2: the sun, the moon and eleven stars bowed down to him!', it: 'Sogno 2: il sole, la luna e undici stelle si inchinavano davanti a lui!' };
        if (a.st.k >= 2) a.done(m); else { a.toast(a.T(m), 1); a.renderTask(); } },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="dream">${a.T((a.st.k || 0) ? { en: 'Dream 2', it: 'Sogno 2' } : { en: 'Dream 1', it: 'Sogno 1' })}</button>`,
      quiz: { q: { en: 'In the second dream, how many stars bowed down to Joseph?', it: 'Nel secondo sogno, quante stelle si inchinavano davanti a Giuseppe?' }, o: [{ en: 'Seven', it: 'Sette' }, { en: 'Eleven', it: 'Undici' }, { en: 'Twelve', it: 'Dodici' }], a: 1 } },

    { key: 'sold', v: ['j28'],
      t: { en: 'Sold into Egypt', it: 'Venduto in Egitto' },
      n: { en: 'Jacob sent Joseph to see how his brothers were. When they saw him coming, they plotted against him. Reuben persuaded them not to kill him. They took off his robe and threw him into an empty cistern; there was no water in it (Genesis 37:13–24). Then a caravan came by on its way to Egypt. Later the brothers dipped Joseph’s robe in goat’s blood, and their father believed Joseph was dead (37:31–34).',
           it: 'Giacobbe mandò Giuseppe a vedere come stavano i fratelli. Quando lo videro arrivare, complottarono contro di lui. Ruben li convinse a non ucciderlo. Gli tolsero la veste e lo gettarono in una cisterna vuota, senz’acqua (Genesi 37:13-24). Poi passò una carovana diretta in Egitto. Più tardi i fratelli intinsero la veste di Giuseppe nel sangue di un capro, e il padre credette che Giuseppe fosse morto (37:31-34).' },
      art: () => B.SKY() + B.HILLS + B.FLOOR + `<path d="M400 420 Q470 400 540 420 L530 520 Q470 534 410 520Z" fill="#4a3a2a"/><ellipse cx="470" cy="420" rx="70" ry="16" fill="#2a1d12" stroke="#8a7a66" stroke-width="6"/>` +
        joseph(470, 520, .8, { armR: 'M12 -66 Q24 -80 26 -96', armL: 'M-12 -66 Q-24 -80 -26 -96' }) + `<path d="M400 420 Q470 400 540 420 L540 430 Q470 412 400 430Z" fill="#7a6a56"/>` +
        brothers(140, 470, 5, 1.05, 44) + `<g class="bob">${[[640, 460], [740, 450], [840, 462]].map(([x, y]) => `<use href="#camel" x="${x}" y="${y}"/>`).join('')}${P({ x: 700, y: 470, s: .95, tunic: '#5a4a6a', hair: '#1e1408', beard: 1, robe: 1, veil: '#efe6d2' })}${P({ x: 900, y: 476, s: .95, tunic: '#7a4a3a', hair: '#1e1408', beard: 1, robe: 1, veil: '#d6c7a8' })}</g>`,
      quiz: { q: { en: 'How much silver did the brothers sell Joseph for?', it: 'Per quanto argento i fratelli vendettero Giuseppe?' }, o: [{ en: 'Thirty shekels', it: 'Trenta sicli' }, { en: 'Twenty shekels', it: 'Venti sicli' }, { en: 'One hundred shekels', it: 'Cento sicli' }], a: 1 } },

    { key: 'pharaoh', task: 1, v: ['j16'],
      t: { en: 'Pharaoh’s dreams', it: 'I sogni del faraone' },
      n: { en: 'In Egypt, Joseph was sold as a slave and later put in prison, though he had done nothing wrong. But the LORD was with him (Genesis 39:20–21). Years later, Pharaoh had dreams nobody could explain, so Joseph was brought from prison. He shaved and changed his clothes (41:1–14). Tap the button to see Pharaoh’s dream by the Nile.',
           it: 'In Egitto Giuseppe fu venduto come schiavo e poi messo in prigione, anche se non aveva fatto nulla di male. Ma il Signore era con lui (Genesi 39:20-21). Anni dopo il faraone fece dei sogni che nessuno sapeva spiegare, e Giuseppe fu fatto uscire dalla prigione. Si rase e si cambiò le vesti (41:1-14). Tocca il pulsante per vedere il sogno del faraone vicino al Nilo.' },
      nDone: { en: 'Joseph explained: seven years of great plenty were coming to Egypt, followed by seven years of famine (41:25–30). He advised Pharaoh to store food during the good years (41:33–36).', it: 'Giuseppe spiegò: sarebbero venuti sette anni di grande abbondanza in Egitto, seguiti da sette anni di carestia (41:25-30). Consigliò al faraone di mettere da parte il cibo negli anni buoni (41:33-36).' },
      art: (d, a) => { const k = d ? 2 : (a.st.k || 0);
        return EGYPT + pharaoh(170, 470, 1.3) + egJoseph(270, 476, 1.25, { armR: 'M12 -66 Q24 -76 28 -88' }) +
          `<g id="cows">${cows(k)}</g>`; },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'cows') return; a.st.k = (a.st.k || 0) + 1; a.$('#cows').innerHTML = cows(a.st.k); a.sfx('sparkle'); a.fx('sparkle', 600, 380);
        const m = a.st.k === 1 ? { en: 'Seven sleek, fat cows came up out of the Nile.', it: 'Sette vacche belle e grasse salirono dal Nilo.' } : { en: 'Then seven ugly, thin cows came up and ate the fat cows (41:2–4)!', it: 'Poi salirono sette vacche brutte e magre e mangiarono le vacche grasse (41:2-4)!' };
        if (a.st.k >= 2) a.done(m); else { a.toast(a.T(m), 1); a.renderTask(); } },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="cows">${a.T((a.st.k || 0) ? { en: 'Seven thin cows', it: 'Sette vacche magre' } : { en: 'Seven fat cows', it: 'Sette vacche grasse' })}</button>`,
      quiz: { q: { en: 'What did Pharaoh’s dreams mean?', it: 'Che cosa significavano i sogni del faraone?' }, o: [{ en: 'Seven years of plenty, then seven years of famine', it: 'Sette anni di abbondanza, poi sette anni di carestia' }, { en: 'A war with seven kings', it: 'Una guerra con sette re' }, { en: 'Seven new pyramids', it: 'Sette nuove piramidi' }], a: 0 } },

    { key: 'grain', task: 1, v: ['j41'],
      t: { en: 'In charge of Egypt', it: 'A capo dell’Egitto' },
      n: { en: 'Pharaoh put his signet ring on Joseph’s finger, dressed him in fine linen and put a gold chain around his neck (41:42). During the seven good years Joseph stored up so much grain that he stopped keeping records (41:48–49). Tap the storehouse to fill it with grain!',
           it: 'Il faraone si tolse l’anello e lo mise al dito di Giuseppe, lo vestì di lino fino e gli mise al collo una collana d’oro (41:42). Nei sette anni buoni Giuseppe ammassò così tanto grano che smise di contarlo (41:48-49). Tocca il magazzino per riempirlo di grano!' },
      art: (d, a) => { const k = d ? 5 : (a.st.k || 0);
        return EGYPT + `<g data-act="store" tabindex="0" role="button" aria-label="storehouse"><rect x="430" y="250" width="320" height="220" fill="#d6b27a" stroke="#a87a45" stroke-width="4"/><rect x="450" y="270" width="280" height="190" fill="#5a3d22"/><rect id="fill" x="450" y="${460 - k * 38}" width="280" height="${k * 38}" fill="#e6c25a" style="transition:all .5s"/>${[490, 560, 630, 700].map((x) => `<path d="M${x} 270 V460" stroke="#a87a45" stroke-width="3"/>`).join('')}${d ? '' : '<circle class="ring" cx="590" cy="360" r="100" fill="none" stroke="#fff" stroke-width="4"/>'}</g>` +
          egJoseph(300, 478, 1.35, { armR: 'M12 -66 Q26 -66 32 -60', over: '<circle cx="32" cy="-60" r="3" fill="#e0b23c"/>' }) + P({ x: 820, y: 486, s: 1.1, tunic: '#f4f1e6', robe: 1, skin: '#b57a4c', armL: 'M-12 -66 Q-24 -76 -20 -90', over: '<ellipse cx="-20" cy="-96" rx="16" ry="10" fill="#e6c25a"/>' });
      },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'store') return; a.st.k = (a.st.k || 0) + 1; a.sfx('step'); a.fx('dust', 590, 360); const f = a.$('#fill'); f.setAttribute('y', 460 - a.st.k * 38); f.setAttribute('height', a.st.k * 38); el.querySelector('.ring')?.remove();
        if (a.st.k >= 5) a.done({ en: 'The storehouse is full, ready for the famine!', it: 'Il magazzino è pieno, pronto per la carestia!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Grain stored', it: 'Grano ammassato' })}</span><span class="slots">${[0,1,2,3,4].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did Joseph do during the seven good years?', it: 'Che cosa fece Giuseppe nei sette anni buoni?' }, o: [{ en: 'He stored up grain', it: 'Ammassò il grano' }, { en: 'He built a ship', it: 'Costruì una nave' }, { en: 'He went home to his father', it: 'Tornò da suo padre' }], a: 0 } },

    { key: 'forgive', task: 1, v: ['j4', 'j5'], vDone: ['j20'], redrawOnDone: 1,
      t: { en: '“I am your brother Joseph”', it: '«Io sono Giuseppe, vostro fratello»' },
      n: { en: 'The famine reached Canaan too, so Jacob sent ten of his sons to Egypt to buy grain. They bowed down to Joseph with their faces to the ground. Joseph recognised them, but they did not recognise him (42:1–8). Just like his dream! Tap Joseph to hear what he said.',
           it: 'La carestia arrivò anche in Canaan, e Giacobbe mandò dieci dei suoi figli in Egitto a comprare grano. Si inchinarono davanti a Giuseppe con la faccia a terra. Giuseppe li riconobbe, ma loro non riconobbero lui (42:1-8). Proprio come nel suo sogno! Tocca Giuseppe per sentire che cosa disse.' },
      nDone: { en: 'Joseph kissed all his brothers and wept (45:15). Jacob came to live in Egypt, and the whole family was saved from the famine (46). Years later Joseph told his brothers:', it: 'Giuseppe baciò tutti i suoi fratelli e pianse (45:15). Giacobbe venne a vivere in Egitto e tutta la famiglia fu salvata dalla carestia (46). Anni dopo Giuseppe disse ai suoi fratelli:' },
      art: (d) => EGYPT + (d ? egJoseph(440, 480, 1.3, { armR: 'M12 -66 Q30 -66 40 -60', armL: 'M-12 -66 Q-30 -66 -40 -60' }) + brothers(530, 486, 6, 1.15, 46) + brothers(250, 486, 4, 1.15, 46)
        : `<g data-act="reveal" tabindex="0" role="button" aria-label="Joseph"><circle class="ring" cx="200" cy="410" r="70" fill="none" stroke="#fff" stroke-width="4"/><rect x="150" y="320" width="100" height="170" fill="transparent"/>${egJoseph(200, 480, 1.35)}</g>` +
          [0, 1, 2, 3, 4, 5].map((i) => B.kneel({ x: 360 + i * 90, y: 488, s: 1.1, tunic: BRO[i], hair: '#2a1a0c', skin: '#c98b5b', beard: 1 }).replace('scale(1.1)', 'scale(-1.1 1.1)')).join('')),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'reveal') { a.sfx('win'); a.fx('sparkle', 440, 410); a.done({ en: '“I am your brother Joseph!”', it: '«Io sono Giuseppe, vostro fratello!»' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Joseph', it: 'Tocca Giuseppe' })}</span>`,
      quiz: { memory: 1, q: { en: '“You intended to harm me, but God intended it for ____.”', it: '«Voi avevate pensato del male contro di me, ma Dio ha pensato di convertirlo in ____».' }, o: [{ en: 'gold', it: 'oro' }, { en: 'good', it: 'bene' }, { en: 'fun', it: 'gioco' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>Joseph’s robe.</b> Many people imagine a “coat of many colours”, from older English translations. The Hebrew phrase is uncertain: the NIV says “ornate robe”, and the Nuova Riveduta says a long robe with sleeves. The game draws a long-sleeved robe with decorated bands, which fits both.</p>
<p><b>Twenty shekels.</b> Children who know the Gospels may say thirty pieces of silver, which is what Judas received (Matthew 26:15). The question uses this as a trap on purpose.</p>
<p><b>Joseph in Egypt.</b> He is drawn clean-shaven in white linen with a gold chain, following 41:14 and 41:42.</p>
<p><b>Shortened parts.</b> Potiphar’s house, the prison dreams of the cupbearer and baker, and the brothers’ several journeys to Egypt (Genesis 39–44) are summarised in one line each. They are worth reading together.</p>`,
    it: `<p><b>La veste di Giuseppe.</b> Molti immaginano una «tunica dai molti colori», dalle traduzioni più vecchie. L’espressione ebraica è incerta: la NIV dice «veste ornata» e la Nuova Riveduta «veste lunga con le maniche». Il gioco disegna una veste lunga con maniche e bande decorate, che va bene per entrambe.</p>
<p><b>Venti sicli.</b> I bambini che conoscono i Vangeli potrebbero dire trenta monete d’argento, cioè il prezzo ricevuto da Giuda (Matteo 26:15). La domanda usa apposta questo tranello.</p>
<p><b>Giuseppe in Egitto.</b> È disegnato rasato, vestito di lino bianco con una collana d’oro, secondo 41:14 e 41:42.</p>
<p><b>Parti abbreviate.</b> La casa di Potifar, i sogni del coppiere e del panettiere in prigione e i vari viaggi dei fratelli in Egitto (Genesi 39-44) sono riassunti in una riga ciascuno. Vale la pena leggerli insieme.</p>`
  },
  living: {
    title: { en: 'The Crash of the Brick Spaceship', it: 'Lo schianto dell’astronave di mattoncini' },
    verse: { en: 'Genesis 45:5; 50:20', it: 'Genesi 45:5; 50:20' },
    story: {
      en: 'Marco spent three whole afternoons snapping together a towering toy spaceship—only for his little brother Luca to knock it over on purpose after Marco shouted, “No, you can’t touch it!” Marco’s ears burned red, and for one wild second he wanted to hide Luca’s favourite dump truck. Then he remembered Joseph telling his brothers in Genesis 50:20, “You intended to harm me, but God intended it for good.” Marco took a slow breath, hugged his grumpy brother, and asked, “Want to help rebuild an even cooler two-pilot space station?” Choosing forgiveness turned a ruined afternoon into the best game all week.',
      it: 'Marco aveva passato tre pomeriggi interi a costruire un’enorme astronave di mattoncini, ma il fratellino Luca la fece crollare apposta dopo che Marco gli aveva urlato: «No, non puoi toccarla!». Le orecchie di Marco diventarono rosse dalla rabbia e per un attimo volle nascondere il camion preferito di Luca. Poi ricordò le parole di Giuseppe ai fratelli in Genesi 50:20: «Voi avevate pensato del male contro di me, ma Dio ha pensato di convertirlo in bene». Marco fece un bel respiro, abbracciò il fratellino e gli disse: «Ti va di costruire insieme una stazione spaziale a due piloti ancora più bella?» Il perdono trasformò un pomeriggio rovinato nel gioco più bello della settimana.'
    },
    tryIt: {
      en: 'When someone hurts your feelings or ruins something, pray for a forgiving heart like Joseph’s and turn a rough moment into good.',
      it: 'Quando qualcuno ti ferisce o rovina qualcosa di tuo, chiedi a Dio un cuore pronto a perdonare come Giuseppe e trasforma il male in bene.'
    }
  }
});

function dream(k) {
  if (!k) return '';
  if (k === 1) return `<g class="fadein">${[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2, x = 640 + Math.cos(a) * 150, y = 210 + Math.sin(a) * 80;
    return `<g transform="translate(${x} ${y}) rotate(${(i < 3 ? 1 : -1) * 18})"><path d="M-10 30 L-6 -20 L6 -20 L10 30Z" fill="#d9b44a"/><path d="M-10 -10 h20" stroke="#8a6a2a" stroke-width="3"/></g>`; }).join('')}
    <g transform="translate(640 210)"><path d="M-12 36 L-8 -30 L8 -30 L12 36Z" fill="#e6c25a"/><path d="M-12 -14 h24" stroke="#8a6a2a" stroke-width="3"/></g></g>`;
  return `<g class="fadein"><circle cx="460" cy="150" r="34" fill="#ffd86a"/><circle cx="820" cy="150" r="28" fill="#e9e6d6"/><circle cx="832" cy="142" r="24" fill="#f6f1e2"/>
    ${Array.from({ length: 11 }, (_, i) => { const x = 470 + i * 34, y = 270 + (i % 2) * 22; return `<path d="M${x} ${y - 10} l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="#d4a72c"/>`; }).join('')}
    <g transform="translate(640 200) scale(.7)">${joseph(0, 40, 1, { robe: 1, robe2: 1 })}</g></g>`;
}
function cows(k) {
  let s = `<g data-act="cows" class="${k >= 2 ? '' : ''}">`;
  if (k >= 1) s += `<g class="${k >= 2 ? 'gone tap' : 'fadein'}">${Array.from({ length: 7 }, (_, i) => `<use href="#cow" transform="translate(${420 + i * 72} ${430 + (i % 2) * 14}) scale(${i % 2 ? .9 : 1})" style="color:#a86a3a"/>`).join('')}</g>`;
  if (k >= 2) s += `<g class="fadein">${Array.from({ length: 7 }, (_, i) => `<use href="#cow" transform="translate(${420 + i * 72} ${430 + (i % 2) * 14}) scale(.55 1)" style="color:#8f8a80"/>`).join('')}</g>`;
  return s + '</g>';
}
}
