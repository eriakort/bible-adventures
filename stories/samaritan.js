/* The Good Samaritan — Luke 10:25–37 */
{
const B = window.BA, P = B.person, J = B.jesus;

const donkey = (x, y, s = 1, rider = '') => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="-34" rx="28" ry="13" fill="#8b8279"/>
  <path d="M-19 -24 v24 M-8 -24 v24 M11 -24 v24 M20 -24 v24" stroke="#756d65" stroke-width="5" stroke-linecap="round"/>
  <path d="M-28 -36 q-12 6 -10 18" stroke="#625a52" stroke-width="3" fill="none"/>
  <path d="M22 -38 L34 -56 L42 -54 L32 -30Z" fill="#8b8279"/>
  <ellipse cx="40" cy="-58" rx="11" ry="7" fill="#8b8279"/>
  <path d="M32 -62 L27 -78 L36 -66Z M38 -63 L39 -79 L44 -64Z" fill="#756d65"/>
  <circle cx="43" cy="-59" r="1.6" fill="#222"/>
  ${rider}
</g>`;

const ROAD = (sky = {}) => B.SKY(sky) +
  `<path d="M0 280 Q240 215 480 285 T960 250 V540 H0Z" fill="url(#hA)"/>` +
  `<path d="M0 375 Q480 330 960 368 V540 H0Z" fill="url(#hB)"/>` +
  `<path d="M0 440 Q320 400 620 442 T960 432 V540 H0Z" fill="url(#fl)"/>` +
  `<path d="M0 492 Q340 462 660 488 T960 478" stroke="#c29558" stroke-width="46" fill="none" opacity=".75"/>` +
  B.bush(90, 445, 24) + B.bush(880, 438, 28);

B.register({
  id: 'samaritan',
  title: { en: 'The Good Samaritan', it: 'Il buon Samaritano' },
  ref: { en: 'Luke 10:25–37', it: 'Luca 10:25-37' },
  book: { en: 'Luke ', it: 'Luca ' },
  cover: 3,
  V: {
    l1027: { r: '10:27', en: 'He answered, “‘Love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind’; and, ‘Love your neighbour as yourself.’”', it: 'Egli rispose: «Ama il Signore Dio tuo con tutto il tuo cuore, con tutta l’anima tua, con tutta la forza tua, con tutta la mente tua, e il tuo prossimo come te stesso».' },
    l1033: { r: '10:33', en: 'But a Samaritan, as he travelled, came where the man was; and when he saw him, he took pity on him.', it: 'Ma un Samaritano, che era in viaggio, giunse presso di lui e, vedendolo, ne ebbe pietà;' },
    l1034: { r: '10:34', en: 'He went to him and bandaged his wounds, pouring on oil and wine. Then he put the man on his own donkey, brought him to an inn and took care of him.', it: 'avvicinatosi, fasciò le sue piaghe versandovi sopra olio e vino, poi lo mise sulla propria cavalcatura, lo condusse a una locanda e si prese cura di lui.' },
    l1036: { r: '10:36', en: '“Which of these three do you think was a neighbour to the man who fell into the hands of robbers?”', it: 'Quale di questi tre ti pare essere stato il prossimo di colui che s’imbatté nei ladroni?»' },
    l1037: { r: '10:37', en: 'The expert in the law replied, “The one who had mercy on him.” Jesus told him, “Go and do likewise.”', it: 'Quegli rispose: «Colui che gli usò misericordia». Gesù gli disse: «Va’, e fa’ anche tu la stessa cosa».' }
  },
  scenes: [
    { key: 'ask', v: ['l1027'],
      t: { en: '“Who is my neighbour?”', it: '«Chi è il mio prossimo?»' },
      n: { en: 'One day an expert in the law asked Jesus how to inherit eternal life, and quoted God’s law: love God completely and love your neighbour as yourself (Luke 10:25–27). Then he asked, “And who is my neighbour?” (10:29). Jesus answered with a story.',
           it: 'Un giorno un dottore della legge chiese a Gesù come ereditare la vita eterna e citò la legge di Dio: ama Dio con tutto il cuore e il tuo prossimo come te stesso (Luca 10:25-27). Poi domandò: «E chi è il mio prossimo?» (10:29). Gesù rispose con una parabola.' },
      art: () => B.SKY() + B.HILLS + B.FLOOR +
        `<g class="bob">${J(360, 470, 1.38, { armR: 'M12 -66 Q26 -72 34 -80' })}</g>` +
        P({ x: 525, y: 474, s: 1.25, tunic: '#5b7fa6', hair: '#2a1a0c', beard: 1, robe: 1, flip: 1 }) +
        B.crowd(650, 442, 3, 2, .72, 38),
      quiz: {
        q: { en: 'What question started Jesus’ story?', it: 'Quale domanda fece nascere la parabola di Gesù?' },
        o: [
          { en: '“Who is my neighbour?”', it: '«Chi è il mio prossimo?»' },
          { en: '“How many loaves are there?”', it: '«Quanti pani ci sono?»' },
          { en: '“Where is the sea?”', it: '«Dov’è il mare?»' }
        ],
        a: 0
      }
    },

    { key: 'road',
      t: { en: 'Trouble on the Jericho road', it: 'Disavventura sulla strada di Gerico' },
      n: { en: 'Jesus began: “A man was going down from Jerusalem to Jericho, when he was attacked by robbers. They stripped him of his clothes, beat him and went away, leaving him half dead” (Luke 10:30).',
           it: 'Gesù raccontò: «Un uomo scendeva da Gerusalemme a Gerico e s’imbatté nei ladroni, i quali lo spogliarono, lo ferirono e poi se ne andarono, lasciandolo mezzo morto» (Luca 10:30).' },
      art: () => ROAD({ sky: 'dusk', sunX: 830, sunY: 165 }) +
        `<g transform="translate(470 462) rotate(-84)">${P({ x: 0, y: 0, s: 1.15, tunic: '#b99c74', hair: '#2a1a0c', beard: 1 })}</g>` +
        `<ellipse cx="290" cy="402" rx="34" ry="20" fill="#8f724d"/>`,
      quiz: {
        q: { en: 'Where was the traveller walking?', it: 'Dove stava andando il viaggiatore?' },
        o: [
          { en: 'From Jerusalem to Jericho', it: 'Da Gerusalemme a Gerico' },
          { en: 'Across the Red Sea', it: 'Attraverso il Mar Rosso' },
          { en: 'Up Mount Carmel', it: 'Sul monte Carmelo' }
        ],
        a: 0
      }
    },

    { key: 'pass', ...B.steps({
        act: 'pass', n: 2, sfx: 'step',
        label: { en: 'Tap each passerby', it: 'Tocca ogni passante' },
        guard: (el) => !el.dataset.p,
        update: (a, k, el) => {
          el.dataset.p = '1';
          el.setAttribute('transform', 'translate(220 -26)');
        },
        msgs: [{ en: 'A priest saw him—and passed by on the other side (10:31).', it: 'Un sacerdote lo vide e passò oltre dal lato opposto (10:31).' }],
        done: { en: 'A Levite also walked past on the other side (10:32).', it: 'Anche un levita passò oltre dal lato opposto (10:32).' }
      }),
      t: { en: 'Walking right past', it: 'Passano oltre' },
      n: { en: 'First a priest came down the road, and later a Levite arrived at the place. Tap both travellers to see what they did when they saw the hurt man.',
           it: 'Prima scese per quella strada un sacerdote, poi arrivò anche un levita. Tocca entrambi i viaggiatori per vedere che cosa fecero davanti all’uomo ferito.' },
      art: (d) => ROAD() +
        `<g transform="translate(430 476) rotate(-84)">${P({ x: 0, y: 0, s: 1.15, tunic: '#b99c74', hair: '#2a1a0c', beard: 1 })}</g>` +
        [
          { x: 180, y: 458, c: '#efe5cc', l: 'priest' },
          { x: 270, y: 462, c: '#5b7fa6', l: 'levite' }
        ].map((p) => `<g data-act="pass" tabindex="0" role="button" aria-label="${p.l}" style="transition:transform .8s ease" ${d ? 'data-p="1" transform="translate(220 -26)"' : ''}>
          ${d ? '' : `<circle class="ring" cx="${p.x}" cy="${p.y - 50}" r="42" fill="none" stroke="#fff" stroke-width="3.5"/>`}
          <rect x="${p.x - 30}" y="${p.y - 115}" width="60" height="125" fill="transparent"/>
          ${P({ x: p.x, y: p.y, s: 1.18, tunic: p.c, hair: '#2a1a0c', beard: 1, robe: 1 })}
        </g>`).join(''),
      quiz: {
        q: { en: 'What did both the priest and the Levite do?', it: 'Che cosa fecero sia il sacerdote sia il levita?' },
        o: [
          { en: 'They stopped and carried him home', it: 'Si fermarono e lo portarono a casa' },
          { en: 'They passed by on the other side', it: 'Passarono oltre dal lato opposto' },
          { en: 'They called a doctor', it: 'Chiamarono un medico' }
        ],
        a: 1
      }
    },

    { key: 'care', ...B.steps({
        act: 'care', n: 3, sfx: 'sparkle',
        label: { en: 'Tap oil, wine and bandage to help', it: 'Tocca olio, vino e benda per aiutarlo' },
        guard: (el) => !el.classList.contains('off'),
        update: (a, k, el) => { el.classList.add('off'); el.blur(); },
        done: { en: 'The Samaritan bandaged his wounds with oil and wine!', it: 'Il Samaritano fasciò le sue piaghe con olio e vino!' }
      }),
      v: ['l1033', 'l1034'],
      t: { en: 'A Samaritan stops to care', it: 'Un Samaritano si ferma ad aiutare' },
      n: { en: 'Then a Samaritan traveller came by. Even though Samaritans and Jews usually avoided each other, he felt deep pity! Tap the oil, wine, and bandage to help care for the injured man.',
           it: 'Poi arrivò un viaggiatore samaritano. Anche se Samaritani ed Ebrei di solito si evitavano, egli ne ebbe pietà! Tocca l’olio, il vino e la benda per curare l’uomo ferito.' },
      art: (d) => ROAD() +
        donkey(175, 448, 1.35) +
        `<g transform="translate(520 478) rotate(-84)">${P({ x: 0, y: 0, s: 1.15, tunic: '#b99c74', hair: '#2a1a0c', beard: 1 })}</g>` +
        `${d ? '<rect x="528" y="454" width="38" height="14" rx="4" fill="#fffdf7" stroke="#c9b48a" stroke-width="2"/>' : ''}` +
        B.kneel({ x: 430, y: 482, s: 1.25, tunic: '#a35b3a', hair: '#2a1a0c', beard: 1 }) +
        [
          { x: 650, y: 460, c: '#e0b23c', lbl: 'oil' },
          { x: 725, y: 460, c: '#8f2d4d', lbl: 'wine' },
          { x: 800, y: 460, c: '#fffdf7', lbl: 'bandage' }
        ].map((item, i) => `<g class="piece${d ? ' off' : ''}" data-act="care" data-drag="1" data-drop-x="510" data-drop-y="465" data-drop-r="150" tabindex="0" role="button" aria-label="${item.lbl}">
          ${d ? '' : `<circle class="ring" cx="${item.x}" cy="${item.y}" r="32" fill="none" stroke="#fff" stroke-width="3"/>`}
          ${i < 2
            ? `<ellipse cx="${item.x}" cy="${item.y + 8}" rx="15" ry="18" fill="${item.c}" stroke="#5a3a1e" stroke-width="2"/><rect x="${item.x - 5}" y="${item.y - 16}" width="10" height="10" fill="${item.c}" stroke="#5a3a1e" stroke-width="2"/>`
            : `<rect x="${item.x - 20}" y="${item.y - 8}" width="40" height="22" rx="6" fill="${item.c}" stroke="#8a7a62" stroke-width="2"/><path d="M${item.x - 12} ${item.y + 3} h24" stroke="#b8792b" stroke-width="2.5"/>`}
        </g>`).join(''),
      quiz: {
        q: { en: 'Who stopped and took pity on the hurt man?', it: 'Chi si fermò ed ebbe pietà dell’uomo ferito?' },
        o: [
          { en: 'A Samaritan', it: 'Un Samaritano' },
          { en: 'A Roman soldier', it: 'Un soldato romano' },
          { en: 'A fisherman', it: 'Un pescatore' }
        ],
        a: 0
      }
    },

    { key: 'inn', ...B.steps({
        act: 'coin', n: 2, sfx: 'win',
        label: { en: 'Tap both silver coins for the innkeeper', it: 'Tocca le due monete d’argento per l’oste' },
        guard: (el) => !el.classList.contains('off'),
        update: (a, k, el) => { el.classList.add('off'); el.blur(); },
        done: { en: '“Look after him—and anything extra I will pay when I return!” (10:35)', it: '«Prenditi cura di lui; e ciò che spenderai di più te lo rimborserò al ritorno!» (10:35)' }
      }),
      v: ['l1034'],
      t: { en: 'Safe at the inn', it: 'Al sicuro nella locanda' },
      n: { en: 'The Samaritan lifted the man onto his own donkey, brought him to an inn, and cared for him. The next day he took out two silver coins (two denarii) to pay the innkeeper (10:35). Tap both coins!',
           it: 'Il Samaritano mise l’uomo sulla propria cavalcatura, lo portò a una locanda e si prese cura di lui. Il giorno dopo diede due denari all’oste per continuare a curarlo (10:35). Tocca entrambe le monete!' },
      art: (d) => B.SKY() + B.HILLS + B.FLOOR +
        `<rect x="520" y="210" width="330" height="220" fill="#dfc496" stroke="#9e7a48" stroke-width="3"/><rect x="505" y="196" width="360" height="22" rx="4" fill="#8a5a2b"/><path d="M585 430 v-110 h75 v110" fill="#6b4423"/>` +
        donkey(215, 452, 1.32, P({ x: -2, y: -36, s: 1.0, tunic: '#b99c74', hair: '#2a1a0c' })) +
        P({ x: 375, y: 454, s: 1.24, tunic: '#a35b3a', hair: '#2a1a0c', beard: 1, robe: 1, armR: 'M12 -66 Q26 -62 34 -68' }) +
        P({ x: 695, y: 446, s: 1.24, tunic: '#6a7a3a', hair: '#3b2414', beard: 1, robe: 1, flip: 1 }) +
        [490, 545].map((cx, i) => `<g class="piece${d ? ' off' : ''}" data-act="coin" tabindex="0" role="button" aria-label="silver coin ${i + 1}">
          ${d ? '' : `<circle class="ring" cx="${cx}" cy="355" r="24" fill="none" stroke="#fff" stroke-width="3"/>`}
          <circle cx="${cx}" cy="355" r="16" fill="#d9dfe6" stroke="#7d8794" stroke-width="2.5"/>
          <circle cx="${cx}" cy="355" r="10" fill="none" stroke="#9aa4b0" stroke-width="1.5"/>
        </g>`).join(''),
      quiz: {
        q: { en: 'How many silver coins (denarii) did the Samaritan give the innkeeper?', it: 'Quanti denari diede il Samaritano all’oste?' },
        o: [
          { en: 'Two', it: 'Due' },
          { en: 'Twenty', it: 'Venti' },
          { en: 'One hundred', it: 'Cento' }
        ],
        a: 0
      }
    },

    { key: 'go', v: ['l1036', 'l1037'],
      t: { en: '“Go and do likewise”', it: '«Va’, e fa’ anche tu la stessa cosa»' },
      n: { en: 'Jesus asked which of the three had been a real neighbour. The expert in the law answered, “The one who had mercy on him.” And Jesus told him—and tells us today—“Go and do likewise.”',
           it: 'Gesù chiese quale dei tre fosse stato il vero prossimo. Il dottore della legge rispose: «Colui che gli usò misericordia». E Gesù disse a lui — e dice anche a noi oggi —: «Va’, e fa’ anche tu la stessa cosa».' },
      art: () => B.SKY({ sky: 'dawn', sunX: 810, sunY: 130 }) + B.HILLS + B.FLOOR +
        `<g class="bob">${J(460, 470, 1.38, { armR: 'M12 -66 Q26 -78 34 -90' })}</g>` +
        P({ x: 325, y: 472, s: 1.22, tunic: '#a35b3a', hair: '#2a1a0c', beard: 1, robe: 1 }) +
        P({ x: 605, y: 472, s: 1.22, tunic: '#b99c74', hair: '#2a1a0c', beard: 1, robe: 1, flip: 1 }),
      quiz: {
        memory: 1,
        q: { en: 'Jesus told him, “Go and do ____.”', it: 'Gesù gli disse: «Va’, e fa’ anche tu la ____ cosa».' },
        o: [{ en: 'likewise', it: 'stessa' }, { en: 'nothing', it: 'nuova' }, { en: 'quietly', it: 'piccola' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>A parable.</b> Jesus told this story to answer “Who is my neighbour?” (Luke 10:29). In the first century, Jews and Samaritans rarely helped each other, so Jesus’ listeners were surprised that the Samaritan—not the priest or Levite—showed true neighbourly love.</p>
<p><b>Showing the robbery gently.</b> Robbers beat the traveller in 10:30. The game describes this faithfully in text while showing him resting on the ground after they leave.</p>`,
    it: `<p><b>Una parabola.</b> Gesù raccontò questa storia per rispondere alla domanda «Chi è il mio prossimo?» (Luca 10:29). Nel primo secolo Ebrei e Samaritani non si aiutavano quasi mai, perciò chi ascoltava rimase sorpreso che fosse proprio il Samaritano a mostrare vero amore.</p>
<p><b>Mostrare l’aggressione con delicatezza.</b> I ladroni picchiano il viaggiatore in 10:30. Il testo lo racconta fedelmente, mentre il disegno lo mostra semplicemente disteso a terra dopo che se ne sono andati.</p>`
  },
  living: {
    title: { en: 'The New Boy at the Bench', it: 'Il ragazzo nuovo sulla panchina' },
    verse: { en: 'Luke 10:37', it: 'Luca 10:37' },
    story: {
      en: 'At recess, a new student named Tariq sat alone on the bench while everyone else rushed to pick soccer teams. Leo wanted to play right away—after all, Tariq didn’t even know the rules yet. Then Leo remembered Jesus’ story of the Good Samaritan and Luke 10:37: “Go and do likewise.” Being a neighbour means noticing the person right in front of you who needs a friend! Leo jogged over, tossed Tariq a spare jersey, and asked, “Want to be on our team? I’ll show you how we play.”',
      it: 'Durante l’intervallo, un nuovo compagno di nome Tariq sedeva tutto solo sulla panchina mentre gli altri correvano a formare le squadre di calcio. Leo voleva iniziare subito a giocare — e poi Tariq non conosceva nemmeno le regole! Ma Leo si ricordò della parabola del buon Samaritano e di Luca 10:37: «Va’, e fa’ anche tu la stessa cosa». Essere prossimo significa accorgersi di chi ha bisogno di un amico proprio accanto a noi! Leo corse alla panchina e disse: «Vuoi giocare in squadra con me? Ti spiego le regole!»'
    },
    tryIt: {
      en: 'Look for one person today who feels left out or needs a hand, and help them kindly without waiting to be asked.',
      it: 'Cerca oggi una persona che si sente sola o ha bisogno di aiuto, e dalle una mano con gentilezza senza aspettare che te lo chieda.'
    }
  }
});
}
