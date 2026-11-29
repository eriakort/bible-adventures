/* Abraham and God's Starry Promise — Genesis 12–21 */
{
const B = window.BA, P = B.person;

const abraham = (x, y, s = 1.28, o = {}) => P({
  x, y, s, tunic: '#8c6a43', hair: o.old ? '#e9e4da' : '#4a301a', beard: 2, robe: 1, skin: '#c48654',
  over: (o.staff === false ? '' : '<path d="M22 -4 L26 -102" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>') + (o.over || ''),
  ...o
});
const sarah = (x, y, s = 1.18, o = {}) => P({
  x, y, s, tunic: '#9c4a3a', veil: '#e8d7b2', robe: 1, skin: '#c98b5b', ...o
});

const CAMP = (sky = {}) => B.SKY(sky) + B.HILLS + B.FLOOR +
  `<path d="M0 444 Q480 412 960 446 V540 H0Z" fill="url(#fl)"/>`;

B.register({
  id: 'abraham',
  title: { en: 'Abraham and the Starry Sky', it: 'Abramo e le stelle del cielo' },
  ref: { en: 'Genesis 12–21', it: 'Genesi 12-21' },
  book: { en: 'Genesis ', it: 'Genesi ' },
  cover: 2,
  V: {
    g121: { r: '12:1', en: 'The LORD had said to Abram, ‘Go from your country, your people and your father’s household to the land I will show you.’', it: 'Il SIGNORE disse ad Abramo: «Va’ via dal tuo paese, dai tuoi parenti e dalla casa di tuo padre, e va’ nel paese che io ti mostrerò».' },
    g155: { r: '15:5', en: 'He took him outside and said, ‘Look up at the sky and count the stars—if indeed you can count them.’ Then he said to him, ‘So shall your offspring be.’', it: 'Poi lo condusse fuori e gli disse: «Guarda il cielo e conta le stelle, se le puoi contare». E soggiunse: «Tale sarà la tua discendenza».' },
    g156: { r: '15:6', en: 'Abram believed the LORD, and he credited it to him as righteousness.', it: 'Egli credette al SIGNORE, che gli contò questo come giustizia.' },
    g1814: { r: '18:14', en: 'Is anything too hard for the LORD? I will return to you at the appointed time next year, and Sarah will have a son.', it: 'Vi è forse qualcosa che sia troppo difficile per il SIGNORE? Al tempo fissato, l’anno prossimo, tornerò e Sara avrà un figlio».' },
    g216: { r: '21:6', en: 'Sarah said, ‘God has brought me laughter, and everyone who hears about this will laugh with me.’', it: 'Sara disse: «Dio mi ha dato di che ridere; chiunque l’udrà riderà con me».' }
  },
  scenes: [
    { key: 'call', ...B.steps({
        act: 'pack', n: 3, sfx: 'step',
        label: { en: 'Tap the tents and camel to pack up', it: 'Tocca le tende e il cammello per partire' },
        guard: (el) => !el.dataset.p,
        update: (a, k, el) => {
          el.dataset.p = '1';
          el.setAttribute('transform', 'translate(75 0)');
          a.fx('dust', el);
        },
        done: { en: 'Abram trusted God and set out without even knowing the map!', it: 'Abramo si fidò di Dio e partì senza conoscere la strada!' }
      }),
      v: ['g121'],
      t: { en: 'A journey by faith', it: 'Un viaggio per fede' },
      n: { en: 'God spoke to Abram in Haran and told him to leave everything behind and travel to a brand-new land. God promised to bless him and make him a blessing to all peoples (Genesis 12:1–3). Tap the tents and camel to set out!',
           it: 'Dio parlò ad Abramo a Caran e gli disse di lasciare tutto per andare verso una terra nuova. Dio promise di benedirlo e di farlo diventare una benedizione per tutti i popoli (Genesi 12:1-3). Tocca le tende e il cammello per partire!' },
      art: (d) => CAMP({ sky: 'dawn', sunX: 820, sunY: 145 }) +
        `<g data-act="pack" tabindex="0" role="button" aria-label="tent 1" style="transition:transform .6s ease" ${d ? 'data-p="1" transform="translate(75 0)"' : ''}>${d ? '' : '<circle class="ring" cx="170" cy="410" r="46" fill="none" stroke="#fff" stroke-width="3.5"/>'}${B.tent(170, 442, '#eadfc4')}</g>` +
        `<g data-act="pack" tabindex="0" role="button" aria-label="tent 2" style="transition:transform .6s ease" ${d ? 'data-p="1" transform="translate(75 0)"' : ''}>${d ? '' : '<circle class="ring" cx="275" cy="422" r="44" fill="none" stroke="#fff" stroke-width="3.5"/>'}${B.tent(275, 452, '#d9c79f')}</g>` +
        `<g data-act="pack" tabindex="0" role="button" aria-label="camel" style="transition:transform .6s ease" ${d ? 'data-p="1" transform="translate(75 0)"' : ''}>${d ? '' : '<circle class="ring" cx="690" cy="435" r="52" fill="none" stroke="#fff" stroke-width="3.5"/>'}<use href="#camel" x="690" y="476"/></g>` +
        abraham(470, 472, 1.32) + sarah(395, 476, 1.2) +
        `<use href="#sheep" x="580" y="482"/><use href="#sheep" x="795" y="484"/>`,
      quiz: {
        q: { en: 'What did God tell Abram to leave?', it: 'Che cosa disse Dio ad Abramo di lasciare?' },
        o: [
          { en: 'His country, his people and his father’s household', it: 'Il suo paese, i suoi parenti e la casa di suo padre' },
          { en: 'Only his shepherd’s staff', it: 'Solo il suo bastone da pastore' },
          { en: 'His sheep behind', it: 'Le sue pecore indietro' }
        ],
        a: 0
      }
    },

    { key: 'altar',
      t: { en: 'An altar in Canaan', it: 'Un altare in Canaan' },
      n: { en: 'Abram was 75 years old when he set out with his wife Sarai and his nephew Lot (Genesis 12:4–5). When they reached Canaan, the LORD appeared to Abram and promised, “To your offspring I will give this land.” So Abram built an altar there to worship the LORD (12:7).',
           it: 'Abramo aveva 75 anni quando partì con sua moglie Sarai e suo nipote Lot (Genesi 12:4-5). Arrivati in Canaan, il SIGNORE gli apparve e promise: «Alla tua discendenza darò questo paese». Così Abramo costruì lì un altare al SIGNORE (12:7).' },
      art: () => CAMP() +
        `<g data-egg="palm" style="cursor:pointer"><path d="M760 442 v-135" stroke="#6b4423" stroke-width="18" stroke-linecap="round"/><ellipse cx="760" cy="276" rx="88" ry="52" fill="#5f8f3a"/><ellipse cx="715" cy="264" rx="54" ry="34" fill="#78a84a"/><ellipse cx="808" cy="270" rx="48" ry="32" fill="#6a9a40"/></g>` +
        `<g transform="translate(520 456)"><ellipse cx="-26" cy="-8" rx="22" ry="13" fill="#9a8f80"/><ellipse cx="22" cy="-8" rx="22" ry="13" fill="#8a8072"/><ellipse cx="0" cy="-22" rx="34" ry="14" fill="#a89e8e"/><path class="flicker" d="M0 -34 q-9 -16 0 -28 q9 12 0 28" fill="#f29a3f"/></g>` +
        `<g class="bob">${abraham(355, 470, 1.3, { armR: 'M12 -66 Q26 -82 32 -98' })}</g>` +
        sarah(265, 474, 1.18) + P({ x: 185, y: 476, s: 1.14, tunic: '#5b7fa6', beard: 1 }),
      quiz: {
        q: { en: 'How old was Abram when he left Haran (Genesis 12:4)?', it: 'Quanti anni aveva Abramo quando partì da Caran (Genesi 12:4)?' },
        o: [
          { en: '25 years old', it: '25 anni' },
          { en: '75 years old', it: '75 anni' },
          { en: '12 years old', it: '12 anni' }
        ],
        a: 1
      }
    },

    { key: 'stars', ...B.steps({
        act: 'star', n: 4, sfx: 'sparkle',
        label: { en: 'Tap the sky to count the stars!', it: 'Tocca il cielo per contare le stelle!' },
        guard: (el) => !el.dataset.on,
        update: (a, k, el) => {
          el.dataset.on = '1';
          el.setAttribute('opacity', '1');
        },
        done: { en: 'More stars than anyone could ever count—and Abram believed the LORD!', it: 'Più stelle di quante si possano contare — e Abramo credette al SIGNORE!' }
      }),
      v: ['g155', 'g156'],
      t: { en: 'Count the stars!', it: 'Conta le stelle!' },
      n: { en: 'Many years went by, and Abram and Sarai still had no children (15:2–3). One starry night God brought Abram outside his tent and gave him a huge promise. Tap the sky to watch the stars shine!',
           it: 'Passarono molti anni e Abramo e Sarai non avevano ancora figli (15:2-3). Una notte stellata Dio condusse Abramo fuori dalla tenda e gli fece una promessa immensa. Tocca il cielo per accendere le stelle!' },
      art: (d) => `<rect width="960" height="540" fill="url(#night)"/>` +
        `<circle cx="840" cy="88" r="30" fill="#f4f1de"/><circle cx="852" cy="80" r="27" fill="#16244a"/>` +
        `<path d="M0 320 Q220 265 480 315 T960 295 V540 H0Z" fill="#2a3557" opacity=".85"/>` +
        `<path d="M0 420 Q480 385 960 418 V540 H0Z" fill="#5e4626"/>` +
        B.tent(165, 434, '#b89f76') +
        abraham(390, 466, 1.38, { old: 1, armR: 'M12 -66 Q24 -86 30 -106' }) +
        [
          [160, 120, [[130,90],[175,115],[145,145],[205,85]]],
          [360, 110, [[330,80],[375,115],[340,150],[410,95],[390,145]]],
          [560, 125, [[520,90],[565,125],[605,95],[545,160],[615,150]]],
          [730, 145, [[695,115],[740,145],[715,180],[775,135],[760,175]]]
        ].map(([cx, cy, pts], i) => `<g data-act="star" tabindex="0" role="button" aria-label="star cluster ${i + 1}" opacity="${d ? 1 : .28}" style="transition:opacity .5s">
          ${d ? '' : `<circle class="ring" cx="${cx}" cy="${cy}" r="50" fill="none" stroke="#ffd86a" stroke-width="3"/>`}
          <rect x="${cx - 60}" y="${cy - 55}" width="130" height="120" fill="transparent"/>
          ${pts.map(([sx, sy], j) => `<path class="twinkle" style="animation-delay:${(j * 0.3).toFixed(1)}s" d="M${sx} ${sy - 9} L${sx + 3} ${sy - 3} L${sx + 9} ${sy} L${sx + 3} ${sy + 3} L${sx} ${sy + 9} L${sx - 3} ${sy + 3} L${sx - 9} ${sy} L${sx - 3} ${sy - 3}Z" fill="#ffd86a"/>`).join('')}
        </g>`).join(''),
      quiz: {
        q: { en: 'What did God compare Abram’s future family to?', it: 'A che cosa paragonò Dio la futura famiglia di Abramo?' },
        o: [
          { en: 'The stars in the sky', it: 'Alle stelle del cielo' },
          { en: 'Leaves in a basket', it: 'Alle foglie in un cesto' },
          { en: 'Boats on a river', it: 'Alle barche su un fiume' }
        ],
        a: 0
      }
    },

    { key: 'visitors', ...B.steps({
        act: 'meal', n: 2, sfx: 'win',
        label: { en: 'Tap bread and bowl to welcome the visitors', it: 'Tocca il pane e la ciotola per accogliere gli ospiti' },
        guard: (el) => !el.classList.contains('off'),
        update: (a, k, el) => { el.classList.add('off'); el.blur(); },
        done: { en: '“Next year Sarah will have a son!”', it: '«L’anno prossimo Sara avrà un figlio!»' }
      }),
      v: ['g1814'],
      t: { en: 'Three visitors at the tent', it: 'Tre ospiti alla tenda' },
      n: { en: 'God gave Abram and Sarai new names—Abraham and Sarah (17:5, 15). One hot day by the trees of Mamre, three visitors came to Abraham’s tent! Abraham hurried to welcome them with food. Serve the meal!',
           it: 'Dio diede ad Abramo e Sarai nomi nuovi: Abrahamo e Sara (17:5, 15). Un giorno caldo presso le querce di Mamre, tre ospiti arrivarono alla tenda di Abrahamo! Egli corse ad accoglierli. Offri il cibo agli ospiti!' },
      art: (d) => CAMP() +
        `<g data-egg="tent" style="cursor:pointer"><path d="M90 448 L220 265 L350 448Z" fill="#d9c79f"/><path d="M220 265 L195 448 L245 448Z" fill="#4a3824" opacity=".65"/></g>` +
        sarah(220, 448, 1.08, { hair: '#e9e4da', veil: '#e8d7b2' }) +
        abraham(415, 468, 1.32, { old: 1, staff: false, armR: 'M12 -66 Q26 -62 34 -68' }) +
        [565, 645, 725].map((vx, i) => P({ x: vx, y: 468, s: 1.25, tunic: ['#ece2cc', '#d9c38f', '#e6d8bc'][i], robe: 1, beard: 1, flip: 1 })).join('') +
        [
          { x: 475, y: 432, lbl: 'bread' },
          { x: 525, y: 432, lbl: 'bowl' }
        ].map((item, i) => `<g class="piece${d ? ' off' : ''}" data-act="meal" tabindex="0" role="button" aria-label="${item.lbl}">
          ${d ? '' : `<circle class="ring" cx="${item.x}" cy="${item.y}" r="22" fill="none" stroke="#fff" stroke-width="3"/>`}
          ${i === 0
            ? `<ellipse cx="${item.x}" cy="${item.y}" rx="18" ry="10" fill="#d9a55e" stroke="#8a5a2b" stroke-width="2"/>`
            : `<path d="M${item.x - 16} ${item.y - 4} h32 q-4 16 -16 16 q-12 0 -16 -16Z" fill="#c99b62" stroke="#6b4423" stroke-width="2"/>`}
        </g>`),
      quiz: {
        q: { en: 'What did Sarah do inside the tent when she heard she would have a son at her old age?', it: 'Che cosa fece Sara nella tenda quando sentì che avrebbe avuto un figlio in tarda età?' },
        o: [
          { en: 'She laughed (18:12)', it: 'Rise tra sé (18:12)' },
          { en: 'She packed a boat', it: 'Preparò una barca' },
          { en: 'She climbed a tree', it: 'Salì su un albero' }
        ],
        a: 0
      }
    },

    { key: 'isaac', v: ['g216'],
      t: { en: 'Laughter and baby Isaac', it: 'Gioia e il piccolo Isacco' },
      n: { en: 'The LORD kept his promise at the exact time he had said! Abraham was 100 years old when Sarah gave birth to their son, and Abraham named him Isaac—which means “he laughs” (Genesis 21:1–5).',
           it: 'Il SIGNORE mantenne la sua promessa al tempo fissato! Abrahamo aveva cento anni quando Sara diede alla luce loro figlio, e lo chiamarono Isacco, che significa «egli ride» (Genesi 21:1-5).' },
      art: () => `<rect width="960" height="540" fill="url(#dusk)"/>` +
        `<circle cx="820" cy="145" r="38" fill="#ffe08a"/>` +
        [[140,70],[260,115],[410,60],[560,105],[690,70]].map(([sx, sy], i) => `<circle class="twinkle" style="animation-delay:${i * 0.4}s" cx="${sx}" cy="${sy}" r="3" fill="#ffd86a"/>`).join('') +
        B.HILLS + B.FLOOR +
        B.tent(160, 442, '#eadfc4') +
        `<g class="bob">${abraham(425, 472, 1.35, { old: 1, armR: 'M12 -66 Q26 -72 34 -78' })}</g>` +
        sarah(525, 474, 1.24, {
          flip: 1,
          armL: 'M-12 -66 Q-22 -52 -6 -48', armR: 'M12 -66 Q20 -52 6 -48',
          over: '<ellipse cx="0" cy="-50" rx="14" ry="8" fill="#f3ede1" stroke="#b8a073" stroke-width="1.5"/><circle cx="-8" cy="-54" r="6" fill="#c98b5b"/>'
        }) +
        `<use href="#sheep" x="720" y="482"/><use href="#camel" x="835" y="478"/>`,
      quiz: {
        memory: 1,
        q: { en: 'Is anything too ____ for the LORD?', it: 'Vi è forse qualcosa che sia troppo ____ per il SIGNORE?' },
        o: [{ en: 'hard', it: 'difficile' }, { en: 'small', it: 'piccola' }, { en: 'far', it: 'lontana' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>Abram and Abraham.</b> Early in Genesis his name is Abram (“exalted father”) and his wife is Sarai. In Genesis 17 God renames them Abraham (“father of many”) and Sarah. The story uses Abram in chapters 12–15 and Abraham from chapter 17 onward, just as the Bible does.</p>
<p><b>Three visitors.</b> Genesis 18:1–2 says the LORD appeared to Abraham and he saw three men standing nearby. The scene shows three visitors while keeping God’s voice gentle and unseen.</p>`,
    it: `<p><b>Abramo e Abrahamo.</b> Nei primi capitoli il suo nome è Abramo («padre esaltato») e quello della moglie è Sarai. In Genesi 17 Dio cambia i loro nomi in Abrahamo («padre di molti») e Sara, e la storia segue questo cambiamento proprio come la Bibbia.</p>
<p><b>I tre ospiti.</b> Genesi 18:1-2 racconta che il SIGNORE apparve ad Abrahamo e che egli vide tre uomini davanti a sé. Il disegno mostra i tre ospiti senza dare un volto umano a Dio.</p>`
  },
  living: {
    title: { en: 'Waiting Like the Stars', it: 'Aspettare guardando le stelle' },
    verse: { en: 'Genesis 18:14', it: 'Genesi 18:14' },
    story: {
      en: '“Do we have to wait ALL winter?” sighed Claire as she pressed her nose against the frosted window, waiting for her grandparents to move closer to town. Months felt endless when you were seven! That night her mom pointed up at the clear winter stars and read Genesis 15:5–6 and 18:14: Abraham and Sarah waited years for baby Isaac, yet God kept every word because nothing is too hard for the LORD. Claire taped a paper star above her bed to remind herself to pray with patience whenever waiting feels long.',
      it: '«Dobbiamo aspettare TUTTO l’inverno?» sospirò Chiara guardando fuori dalla finestra, aspettando che i nonni si trasferissero nella casa nuova vicino a loro. I mesi sembrano infiniti quando hai sette anni! Quella sera la mamma le mostrò le stelle del cielo e lesse Genesi 15:5-6 e 18:14: Abramo e Sara aspettarono molti anni il piccolo Isacco, ma Dio mantenne ogni parola perché nulla è troppo difficile per il SIGNORE. Chiara appese una stellina di carta sopra il letto per ricordarsi di pregare con pazienza.'
    },
    tryIt: {
      en: 'When you are waiting for something important, look at the night sky and thank God that he always keeps his promises.',
      it: 'Quando aspetti qualcosa di importante, guarda le stelle la sera e ringrazia Dio perché mantiene sempre le sue promesse.'
    }
  }
});
}
