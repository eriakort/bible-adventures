/* Jesus Blesses the Children — Matthew 19:13–15; Mark 10:13–16 */
{
const B = window.BA, P = B.person, J = B.jesus;
const MK = { en: 'Mark ', it: 'Marco ' };

const KIDS = [
  { x: 140, y: 492, s: .72, tunic: '#e07a5f', hair: '#3b2414' },
  { x: 220, y: 498, s: .62, tunic: '#5b7fa6', hair: '#2a1a0c' },
  { x: 300, y: 490, s: .76, tunic: '#d8a73c', hair: '#5a3418', veil: '#8a5a7a', robe: 1 },
  { x: 375, y: 500, s: .58, tunic: '#6a9a40', hair: '#1e1408' }
];
const PARENTS = [
  { x: 105, y: 486, s: 1.15, tunic: '#9c4a3a', veil: '#d9c38f', robe: 1 },
  { x: 265, y: 488, s: 1.18, tunic: '#4f6d8a', hair: '#2a1a0c', beard: 1, robe: 1 },
  { x: 345, y: 488, s: 1.14, tunic: '#7a5a3a', veil: '#c9774a', robe: 1 }
];
const DISCIPLES = [
  { x: 520, y: 486, s: 1.18, tunic: '#5b7fa6' },
  { x: 585, y: 492, s: 1.15, tunic: '#a35b3a' },
  { x: 645, y: 488, s: 1.16, tunic: '#6a7a3a' }
];

const MEADOW = (sky = {}) => B.SKY(sky) + B.HILLS +
  `<path d="M0 398 Q260 364 560 392 T960 390 V540 H0Z" fill="#92ab52"/>` +
  `<path d="M0 442 Q480 412 960 446 V540 H0Z" fill="#7f9944"/>` +
  `<g data-egg="palm" style="cursor:pointer"><path d="M88 416 v-92" stroke="#6b4423" stroke-width="11" stroke-linecap="round"/><ellipse cx="88" cy="306" rx="54" ry="34" fill="#5f8f3a"/><ellipse cx="62" cy="296" rx="32" ry="22" fill="#78a84a"/><ellipse cx="114" cy="300" rx="28" ry="20" fill="#6a9a40"/></g>` +
  `<use href="#sheep" x="850" y="454"/><use href="#sheep" x="900" y="472"/>`;

const FLOWERS = (pts) => pts.map(([x, y], i) =>
  `<g><path d="M${x} ${y} v12" stroke="#4d7426" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4.5" fill="${['#ffd86a', '#fffbe6', '#e5534b', '#f29a3f'][i % 4]}"/></g>`
).join('');

B.register({
  id: 'children',
  title: { en: 'Jesus Blesses the Children', it: 'Gesù benedice i bambini' },
  ref: { en: 'Matthew 19:13–15; Mark 10', it: 'Matteo 19:13-15; Marco 10' },
  book: { en: 'Matthew ', it: 'Matteo ' },
  cover: 2,
  V: {
    m1913: { r: '19:13', en: 'Then people brought little children to Jesus for him to place his hands on them and pray for them. But the disciples rebuked them.', it: 'Allora gli furono presentati dei bambini perché imponesse loro le mani e pregasse; ma i discepoli li sgridarono.' },
    m1914: { r: '19:14', en: 'Jesus said, ‘Let the little children come to me, and do not hinder them, for the kingdom of heaven belongs to such as these.’', it: 'Ma Gesù disse: «Lasciate stare i bambini e non impedite loro di venire da me, perché il regno dei cieli è di chi è come loro».' },
    m1915: { r: '19:15', en: 'When he had placed his hands on them, he went on from there.', it: 'E, imposte loro le mani, se ne andò via di là.' },
    k1015: { b: MK, r: '10:15', en: 'Truly I tell you, anyone who will not receive the kingdom of God like a little child will never enter it.', it: 'In verità io vi dico che chiunque non avrà ricevuto il regno di Dio come un bambino, non vi entrerà affatto.' },
    k1016: { b: MK, r: '10:16', en: 'And he took the children in his arms, placed his hands on them and blessed them.', it: 'E, presili in braccio, li benediceva ponendo le mani su di loro.' }
  },
  scenes: [
    { key: 'crowd',
      t: { en: 'Parents bring their children', it: 'I genitori portano i bambini' },
      n: { en: 'Jesus travelled across the River Jordan, teaching the crowds and healing people who were sick (Matthew 19:1–2). Moms and dads heard he was nearby and brought their little children to see him.',
           it: 'Gesù viaggiava oltre il fiume Giordano, insegnando alla folla e guarendo gli ammalati (Matteo 19:1-2). Mamme e papà seppero che era lì vicino e gli portarono i loro bambini.' },
      art: () => MEADOW() +
        `<path d="M0 326 Q240 310 480 328 T960 322 V348 Q700 356 480 348 T0 348Z" fill="url(#wa)"/>` +
        FLOWERS([[160, 502], [290, 488], [740, 504], [820, 492]]) +
        B.crowd(560, 405, 5, 2, .72, 34) +
        J(720, 488, 1.3, { armR: 'M12 -66 Q24 -76 28 -88' }) +
        `<g class="bob">${PARENTS.map((p) => P(p)).join('')}${KIDS.map((k) => P({ ...k, skin: '#c98b5b' })).join('')}</g>`,
      quiz: {
        q: { en: 'Why did people bring their little children to Jesus?', it: 'Perché la gente portò i bambini da Gesù?' },
        o: [
          { en: 'For him to place his hands on them and pray', it: 'Perché imponesse loro le mani e pregasse' },
          { en: 'To ask him for coins', it: 'Per chiedergli delle monete' },
          { en: 'To race across the river', it: 'Per fare una gara sul fiume' }
        ],
        a: 0
      }
    },

    { key: 'hinder', ...B.steps({
        act: 'step', n: 3, sfx: 'step',
        label: { en: 'Tap each family to bring them up', it: 'Tocca ogni famiglia per farla avvicinare' },
        guard: (el) => !el.dataset.s,
        update: (a, k, el) => {
          el.dataset.s = '1';
          el.setAttribute('transform', 'translate(96 0)');
          a.fx('dust', el);
        },
        msgs: [
          { en: '“Step back!” said the disciples.', it: '«Indietro!» dissero i discepoli.' },
          { en: '“Jesus is too busy!” they warned.', it: '«Gesù è troppo occupato!» dissero.' }
        ],
        done: { en: 'The disciples rebuked them—but Jesus saw it all!', it: 'I discepoli li sgridarono, ma Gesù vide tutto!' }
      }),
      v: ['m1913'],
      t: { en: 'In the way', it: 'Sulla strada' },
      n: { en: 'People hurried forward with their little children so Jesus could pray for them. Tap each family to walk closer—and see what the disciples did.',
           it: 'La gente si avvicinò con i bambini perché Gesù pregasse per loro. Tocca ogni famiglia per farla avanzare e guarda che cosa fecero i discepoli.' },
      art: (d) => MEADOW() +
        J(790, 488, 1.32) +
        DISCIPLES.map((ds) => P({ ...ds, hair: '#2a1a0c', beard: 1, armL: 'M-12 -66 Q-32 -70 -38 -62' })).join('') +
        [0, 1, 2].map((i) => {
          const p = PARENTS[i], k = KIDS[i];
          return `<g data-act="step" tabindex="0" role="button" aria-label="family" style="transition:transform .6s ease" ${d ? 'data-s="1" transform="translate(96 0)"' : ''}>
            <rect x="${p.x - 24}" y="365" width="90" height="145" fill="transparent"/>
            ${P(p)}${P({ ...k, x: p.x + 36, skin: '#c98b5b' })}
          </g>`;
        }).join(''),
      quiz: {
        q: { en: 'What did the disciples do when people brought the children?', it: 'Che cosa fecero i discepoli quando furono portati i bambini?' },
        o: [
          { en: 'They threw a party', it: 'Organizzarono una festa' },
          { en: 'They rebuked them', it: 'Li sgridarono' },
          { en: 'They sang a song', it: 'Cantarono un canto' }
        ],
        a: 1
      }
    },

    { key: 'come', ...B.steps({
        act: 'come', n: 4, sfx: 'sparkle',
        label: { en: 'Tap or drag each child to Jesus', it: 'Tocca o trascina ogni bambino da Gesù' },
        guard: (el) => !el.dataset.c,
        update: (a, k, el) => {
          el.dataset.c = '1';
          const i = +el.dataset.i;
          const destX = 585 + i * 52, srcX = KIDS[i].x;
          el.setAttribute('transform', `translate(${destX - srcX} 0)`);
        },
        done: { en: '“Let the little children come to me!”', it: '«Lasciate stare i bambini e non impedite loro di venire da me!»' }
      }),
      v: ['m1914'],
      t: { en: '“Let the little children come”', it: '«Lasciate venire i bambini»' },
      n: { en: 'Mark 10:14 says when Jesus saw what the disciples did, he was indignant! He stepped forward with open arms. Tap or drag each child to come right to Jesus!',
           it: 'Marco 10:14 racconta che Gesù, veduto ciò, si indignò! Si fece avanti a braccia aperte. Tocca o trascina ogni bambino per farlo andare da Gesù!' },
      art: (d) => MEADOW({ sky: 'dawn', sunX: 830, sunY: 160 }) +
        FLOWERS([[460, 495], [530, 512], [790, 502], [870, 510]]) +
        DISCIPLES.map((ds, i) => P({ ...ds, x: 110 + i * 52, y: 454, s: .92, hair: '#2a1a0c', beard: 1 })).join('') +
        J(710, 490, 1.38, { armL: 'M-12 -66 Q-32 -62 -40 -52', armR: 'M12 -66 Q32 -62 40 -52' }) +
        KIDS.map((k, i) => {
          const destX = 585 + i * 52;
          return `<g data-act="come" data-drag="1" data-drop-x="700" data-drop-y="445" data-drop-r="200" data-i="${i}" tabindex="0" role="button" aria-label="child" style="transition:transform .7s ease" ${d ? `data-c="1" transform="translate(${destX - k.x} 0)"` : ''}>
            ${d ? '' : `<circle class="ring" cx="${k.x}" cy="462" r="34" fill="none" stroke="#fff" stroke-width="3.5"/>`}
            <rect x="${k.x - 24}" y="405" width="48" height="100" fill="transparent"/>
            ${P({ ...k, skin: '#c98b5b' })}
          </g>`;
        }).join(''),
      quiz: {
        q: { en: 'Why did Jesus tell his disciples not to stop the children?', it: 'Perché Gesù disse ai discepoli di non impedire ai bambini di avvicinarsi?' },
        o: [
          { en: 'Because the kingdom of heaven belongs to such as these', it: 'Perché il regno dei cieli è di chi è come loro' },
          { en: 'Because they brought lunch for the crowd', it: 'Perché avevano portato il pranzo per la folla' },
          { en: 'Because it was getting dark', it: 'Perché si stava facendo buio' }
        ],
        a: 0
      }
    },

    { key: 'bless', ...B.steps({
        act: 'bless', n: 4, sfx: 'sparkle',
        label: { en: 'Tap each child as Jesus blesses them', it: 'Tocca ogni bambino mentre Gesù lo benedice' },
        guard: (el) => !el.dataset.b,
        update: (a, k, el) => {
          el.dataset.b = '1';
          const fl = el.querySelector('.blossom');
          if (fl) fl.setAttribute('opacity', '1');
        },
        done: { en: 'He placed his hands on them and blessed them!', it: 'Li benediceva ponendo le mani su di loro!' }
      }),
      v: ['k1015'], vDone: ['k1016'],
      t: { en: 'In his arms', it: 'Tra le sue braccia' },
      n: { en: 'Jesus explained that anyone who wants God’s kingdom must welcome it with a child’s simple trust (Mark 10:15). Then he took the children in his arms, placed his hands on them, and blessed them. Tap each child!',
           it: 'Gesù spiegò che chiunque vuole entrare nel regno di Dio deve accoglierlo con la fiducia semplice di un bambino (Marco 10:15). Poi li prese in braccio e li benedisse. Tocca ogni bambino!' },
      art: (d) => MEADOW({ sunX: 830, sunY: 110 }) +
        `<g class="bob">${J(480, 490, 1.42, { armL: 'M-12 -66 Q-34 -56 -44 -48', armR: 'M12 -66 Q34 -56 44 -48' })}</g>` +
        [375, 430, 530, 585].map((x, i) => {
          const k = KIDS[i];
          return `<g data-act="bless" data-i="${i}" tabindex="0" role="button" aria-label="child" ${d ? 'data-b="1"' : ''}>
            ${d ? '' : `<circle class="ring" cx="${x}" cy="462" r="32" fill="none" stroke="#fff" stroke-width="3.5"/>`}
            <rect x="${x - 24}" y="405" width="48" height="100" fill="transparent"/>
            ${P({ ...k, x, y: 498, skin: '#c98b5b', armL: 'M-12 -66 Q-22 -78 -24 -90', armR: 'M12 -66 Q22 -78 24 -90' })}
            <g class="blossom" opacity="${d ? 1 : 0}" style="transition:opacity .5s">${FLOWERS([[x - 16, 502], [x + 16, 504]])}</g>
          </g>`;
        }).join(''),
      quiz: {
        q: { en: 'How should we receive the kingdom of God (Mark 10:15)?', it: 'Come bisogna ricevere il regno di Dio (Marco 10:15)?' },
        o: [
          { en: 'With lots of money', it: 'Con molti soldi' },
          { en: 'Like a little child', it: 'Come un bambino' },
          { en: 'With a sword and shield', it: 'Con una spada e uno scudo' }
        ],
        a: 1
      }
    },

    { key: 'kingdom', v: ['m1914', 'm1915'],
      t: { en: 'Loved by Jesus', it: 'Amati da Gesù' },
      n: { en: 'When Jesus had placed his hands on the children and prayed for them, he went on his way (Matthew 19:15). Every child—quiet or bouncy, young or older—matters deeply to Jesus.',
           it: 'Dopo aver imposto le mani sui bambini e averli benedetti, Gesù partì di là (Matteo 19:15). Ogni bambino — timido o vivace, piccolo o più grande — è prezioso agli occhi di Gesù.' },
      art: () => MEADOW({ sky: 'dusk', sunX: 820, sunY: 160 }) +
        FLOWERS([[220, 502], [310, 488], [410, 506], [560, 504], [660, 492], [750, 504]]) +
        `<g class="bob">${J(480, 492, 1.38, { armL: 'M-12 -66 Q-28 -58 -36 -50', armR: 'M12 -66 Q28 -58 36 -50' })}</g>` +
        [375, 430, 530, 585].map((x, i) => P({ ...KIDS[i], x, y: 498, skin: '#c98b5b' })).join('') +
        PARENTS.map((p, i) => P({ ...p, x: 180 + i * 75, y: 486, s: 1.08 })).join(''),
      quiz: {
        memory: 1,
        q: { en: '“Let the little children come to me, and do not hinder them, for the kingdom of ____ belongs to such as these.”', it: '«Lasciate stare i bambini e non impedite loro di venire da me, perché il regno dei ____ è di chi è come loro».' },
        o: [{ en: 'heaven', it: 'cieli' }, { en: 'kings', it: 're' }, { en: 'earth', it: 'monti' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>Two Gospels.</b> Matthew 19:13–15, Mark 10:13–16 and Luke 18:15–17 all tell this moment. Matthew says “the kingdom of heaven”, while Mark and Luke say “the kingdom of God” and add that Jesus was indignant and took the children in his arms to bless them. The game shows which book each verse comes from.</p>
<p><b>How Jesus is shown.</b> As elsewhere, Jesus is drawn as a first-century Jewish man without a halo.</p>
<p><b>“Like a little child”.</b> Jesus wasn’t saying children are never naughty; he pointed to how a young child receives a gift with simple trust rather than trying to earn it.</p>`,
    it: `<p><b>Due Vangeli.</b> Matteo 19:13-15, Marco 10:13-16 e Luca 18:15-17 raccontano tutti questo episodio. Matteo dice «il regno dei cieli», mentre Marco e Luca dicono «il regno di Dio» e aggiungono che Gesù si indignò e prese i bambini in braccio per benedirli. Il gioco indica da quale libro proviene ciascun versetto.</p>
<p><b>Come è mostrato Gesù.</b> Come altrove, Gesù è disegnato come un uomo ebreo del primo secolo senza aureola.</p>
<p><b>«Come un bambino».</b> Gesù non intendeva dire che i bambini siano sempre perfetti, ma indicava il modo in cui un bambino riceve un dono con fiducia semplice, senza cercare di meritarselo.</p>`
  },
  living: {
    title: { en: 'Too Little to Help?', it: 'Troppo piccoli per contare?' },
    verse: { en: 'Matthew 19:14', it: 'Matteo 19:14' },
    story: {
      en: 'Before Sunday service started, six-year-old Leo wanted to help arrange the songbooks, but two older kids sighed, “Step back, you’re too little—you’ll drop them!” Leo’s shoulders slumped and he sat quietly on the steps until Miss Elena knelt beside him and read Matthew 19:14: “Let the little children come to me, and do not hinder them, for the kingdom of heaven belongs to such as these.” Jesus never thinks kids are in the way—he delights in their songs, their questions, and their prayers right now! Smiling wide, Miss Elena handed Leo a neat stack of welcome cards to pass out at the door.',
      it: 'Prima che iniziasse l’incontro in chiesa, il piccolo Leo di sei anni voleva aiutare a sistemare i libretti dei canti, ma due ragazzi più grandi sbuffarono: «Spostati, sei troppo piccolo, li farai cadere!» Leo abbassò le spalle e si sedette triste sui gradini, finché la maestra Elena gli si sedette accanto e lesse Matteo 19:14: «Lasciate stare i bambini e non impedite loro di venire da me, perché il regno dei cieli è di chi è come loro». Per Gesù i bambini non sono mai di troppo: egli gioisce dei loro canti, delle loro domande e delle loro preghiere già oggi! Con un sorriso, Elena affidò a Leo i foglietti di benvenuto da dare all’ingresso.'
    },
    tryIt: {
      en: 'Talk to Jesus in prayer just as you are today, and welcome someone younger into your game or project.',
      it: 'Parla con Gesù nella preghiera così come sei oggi, e accogli qualcuno più piccolo nel tuo gioco o nei tuoi compiti.'
    }
  }
});
}
