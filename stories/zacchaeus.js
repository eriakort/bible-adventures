/* Zacchaeus Climbs a Tree — Luke 19:1–10 */
{
const B = window.BA, P = B.person, J = B.jesus;

const zac = (x, y, s = .88, o = {}) => P({
  x, y, s, tunic: '#8f2d2d', hair: '#2a1a0c', beard: 1, robe: 1, skin: '#c48654',
  over: '<rect x="-15" y="-56" width="30" height="6" rx="2" fill="#e0b23c"/>' + (o.over || ''),
  ...o
});

const SYCAMORE = (x, y) => `<g transform="translate(${x} ${y})">
  <path d="M-22 0 Q-16 -90 -24 -165 L24 -165 Q16 -90 24 0Z" fill="#6b4423"/>
  <path d="M0 -130 L-95 -195 L-80 -212 L0 -152 L90 -208 L102 -188 L12 -136Z" fill="#6b4423"/>
  <ellipse cx="-82" cy="-232" rx="78" ry="52" fill="#5f8f3a"/>
  <ellipse cx="75" cy="-226" rx="76" ry="50" fill="#537f32"/>
  <ellipse cx="0" cy="-268" rx="95" ry="62" fill="#6d9e44"/>
  <ellipse cx="-24" cy="-212" rx="68" ry="42" fill="#7aa94f"/>
</g>`;

const JERICHO_BG = (sky = {}) => B.SKY(sky) + B.HILLS +
  `<rect x="640" y="295" width="230" height="125" fill="#e4cda1" stroke="#b89862" stroke-width="2"/>` +
  `<rect x="628" y="282" width="254" height="18" rx="4" fill="#b8792b"/>` +
  `<path d="M0 404 Q480 374 960 404 V540 H0Z" fill="url(#fl)"/>` +
  `<path d="M0 486 Q480 462 960 486" stroke="#c99c5f" stroke-width="48" fill="none" opacity=".7"/>`;

B.register({
  id: 'zacchaeus',
  title: { en: 'Zacchaeus Climbs a Tree', it: 'Zaccheo sale sul sicomoro' },
  ref: { en: 'Luke 19:1–10', it: 'Luca 19:1-10' },
  book: { en: 'Luke ', it: 'Luca ' },
  cover: 1,
  V: {
    l194: { r: '19:4', en: 'So he ran ahead and climbed a sycamore-fig tree to see him, since Jesus was coming that way.', it: 'Allora, per vederlo, corse avanti e salì sopra un sicomoro, perché egli doveva passare per quella via.' },
    l195: { r: '19:5', en: 'When Jesus reached the spot, he looked up and said to him, ‘Zacchaeus, come down immediately. I must stay at your house today.’', it: 'Quando Gesù giunse in quel luogo, alzati gli occhi, gli disse: «Zaccheo, scendi, presto, perché oggi debbo fermarmi a casa tua».' },
    l198: { r: '19:8', en: 'But Zacchaeus stood up and said to the Lord, ‘Look, Lord! Here and now I give half of my possessions to the poor, and if I have cheated anybody out of anything, I will pay back four times the amount.’', it: 'Ma Zaccheo si fece avanti e disse al Signore: «Ecco, Signore, io do la metà dei miei beni ai poveri; se ho frodato qualcuno di qualcosa gli rendo il quadruplo».' },
    l1910: { r: '19:10', en: 'For the Son of Man came to seek and to save the lost.', it: 'perché il Figlio dell’uomo è venuto per cercare e salvare ciò che era perduto.' }
  },
  scenes: [
    { key: 'crowd',
      t: { en: 'Too short to see!', it: 'Troppo basso per vedere!' },
      n: { en: 'Jesus entered Jericho and was passing through (Luke 19:1). A wealthy chief tax collector named Zacchaeus wanted to see who Jesus was, but the crowd was tall and Zacchaeus was short (19:2–3).',
           it: 'Gesù entrò a Gerico e attraversava la città (Luca 19:1). Un capo dei pubblicani molto ricco, di nome Zaccheo, cercava di vedere chi fosse Gesù, ma la folla era alta e Zaccheo era piccolo di statura (19:2-3).' },
      art: () => JERICHO_BG() +
        J(200, 466, 1.32) +
        B.crowd(310, 422, 6, 2, 1.05, 48) +
        `<g class="bob">${zac(670, 488, .82)}</g>`,
      quiz: {
        q: { en: 'Why couldn’t Zacchaeus see Jesus through the crowd?', it: 'Perché Zaccheo non riusciva a vedere Gesù tra la folla?' },
        o: [
          { en: 'Because he was short', it: 'Perché era piccolo di statura' },
          { en: 'Because it was midnight', it: 'Perché era mezzanotte' },
          { en: 'Because his eyes were closed', it: 'Perché aveva gli occhi chiusi' }
        ],
        a: 0
      }
    },

    { key: 'tree', task: 1, v: ['l194'], redrawOnDone: 1,
      t: { en: 'Up the sycamore-fig tree', it: 'Su per il sicomoro' },
      n: { en: 'Zacchaeus didn’t give up! He ran ahead along the road and spotted a leafy sycamore-fig tree. Tap or drag Zacchaeus up into the branches!',
           it: 'Zaccheo non si arrese! Corse avanti lungo la strada e vide un grande albero di sicomoro. Tocca o trascina Zaccheo sui rami!' },
      art: (d) => JERICHO_BG() +
        SYCAMORE(620, 455) +
        J(210, 468, 1.3) +
        B.crowd(310, 424, 4, 2, .95, 44) +
        `<g data-act="climb" data-drag="1" data-drop-x="620" data-drop-y="270" data-drop-r="180" tabindex="0" role="button" aria-label="Zacchaeus" style="transition:transform .7s ease" ${d ? 'transform="translate(36 -185)"' : ''}>
          ${d ? '' : '<circle class="ring" cx="555" cy="435" r="46" fill="none" stroke="#fff" stroke-width="3.5"/>'}
          <rect x="515" y="365" width="80" height="125" fill="transparent"/>
          ${zac(555, 476, .84)}
        </g>`,
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'climb') return;
        a.done({ en: 'High in the branches, he could see Jesus clearly!', it: 'Su tra i rami riusciva a vedere Gesù perfettamente!' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap or drag Zacchaeus up the tree', it: 'Tocca o trascina Zaccheo sull’albero' })}</span>`,
      quiz: {
        q: { en: 'What kind of tree did Zacchaeus climb?', it: 'Su quale albero salì Zaccheo?' },
        o: [
          { en: 'A sycamore-fig tree', it: 'Un sicomoro' },
          { en: 'An olive sapling', it: 'Un piccolo ulivo' },
          { en: 'A pine tree', it: 'Un pino' }
        ],
        a: 0
      }
    },

    { key: 'look', task: 1, v: ['l195'], redrawOnDone: 1,
      t: { en: '“Come down immediately!”', it: '«Scendi, presto!»' },
      n: { en: 'When Jesus reached that tree, he stopped, looked right up, and called Zacchaeus by name: “Zacchaeus, come down immediately. I must stay at your house today.” Tap Zacchaeus to climb right down!',
           it: 'Quando Gesù arrivò proprio lì, alzò gli occhi e chiamò Zaccheo per nome: «Zaccheo, scendi, presto, perché oggi debbo fermarmi a casa tua». Tocca Zaccheo per farlo scendere subito!' },
      nDone: { en: 'So Zacchaeus came down at once and welcomed him gladly (19:6).', it: 'Ed egli si affrettò a scendere e lo accolse con gioia (19:6).' },
      art: (d) => JERICHO_BG() +
        SYCAMORE(620, 455) +
        J(435, 472, 1.38, d ? { armR: 'M12 -66 Q26 -62 34 -68' } : { armR: 'M12 -66 Q26 -88 32 -106' }) +
        `<g data-act="down" tabindex="0" role="button" aria-label="Zacchaeus" style="transition:transform .7s ease" ${d ? 'transform="translate(-40 190)"' : ''}>
          ${d ? '' : '<circle class="ring" cx="592" cy="246" r="46" fill="none" stroke="#ffd86a" stroke-width="3.5"/>'}
          <rect x="550" y="195" width="84" height="115" fill="transparent"/>
          ${zac(592, 290, .84)}
        </g>`,
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'down') return;
        a.sfx('win');
        a.done({ en: 'Zacchaeus climbed down at once and welcomed Jesus gladly!', it: 'Zaccheo scese subito e accolse Gesù con gioia!' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Zacchaeus in the tree', it: 'Tocca Zaccheo sull’albero' })}</span>`,
      quiz: {
        q: { en: 'What did Jesus say he must do today?', it: 'Che cosa disse Gesù che doveva fare quel giorno?' },
        o: [
          { en: 'Stay at Zacchaeus’s house', it: 'Fermarsi a casa di Zaccheo' },
          { en: 'Sail across the lake', it: 'Attraversare il lago in barca' },
          { en: 'Climb the tree too', it: 'Salire anche lui sull’albero' }
        ],
        a: 0
      }
    },

    { key: 'welcome',
      t: { en: 'Joy inside, grumbling outside', it: 'Gioia in casa, mormorii fuori' },
      n: { en: 'All the people saw this and began to mutter, “He has gone to be the guest of a sinner” (Luke 19:7). Everyone knew Zacchaeus had cheated people as a tax collector—yet Jesus still loved him and ate with him!',
           it: 'Vedendo ciò, tutti mormoravano dicendo: «È andato ad alloggiare da un uomo peccatore!» (Luca 19:7). Tutti sapevano che Zaccheo aveva imbrogliato con le tasse, eppure Gesù lo amò e sedette a casa sua!' },
      art: () => `<rect width="960" height="540" fill="#ecd7ad"/><rect y="430" width="960" height="110" fill="#b88a5a"/><rect x="330" y="340" width="300" height="90" fill="#8a5a2b"/><rect x="315" y="330" width="330" height="18" rx="4" fill="#a8703b"/>` +
        `<ellipse cx="420" cy="322" rx="22" ry="9" fill="#d9a55e"/><ellipse cx="520" cy="322" rx="22" ry="9" fill="#d9a55e"/>` +
        J(390, 442, 1.32) + `<g class="bob">${zac(555, 446, 1.0, { flip: 1 })}</g>` +
        P({ x: 145, y: 452, s: 1.15, tunic: '#5b7fa6', beard: 1 }) + P({ x: 795, y: 452, s: 1.15, tunic: '#6a7a3a', beard: 1, flip: 1 }),
      quiz: {
        q: { en: 'How did the crowd react when Jesus went to Zacchaeus’s house?', it: 'Come reagì la folla quando Gesù andò a casa di Zaccheo?' },
        o: [
          { en: 'They muttered and grumbled', it: 'Mormorò contro Gesù' },
          { en: 'They threw flowers', it: 'Lanciò dei fiori' },
          { en: 'They fell asleep', it: 'Si addormentò' }
        ],
        a: 0
      }
    },

    { key: 'share', ...B.steps({
        act: 'bag', n: 4, sfx: 'win',
        label: { en: 'Tap all 4 gifts to share and repay', it: 'Tocca tutti e 4 i sacchetti per donare e restituire' },
        guard: (el) => !el.classList.contains('off'),
        update: (a, k, el) => { el.classList.add('off'); el.blur(); },
        done: { en: 'Half to the poor, and four times back to anyone he cheated!', it: 'Metà ai poveri e quattro volte tanto a chi aveva frodato!' }
      }),
      v: ['l198'],
      t: { en: 'A brand-new heart', it: 'Un cuore completamente nuovo' },
      n: { en: 'Meeting Jesus changed Zacchaeus completely! He stood up and promised to give half of everything he owned to the poor and pay back four times anyone he had cheated. Tap the 4 bags to share generously!',
           it: 'L’incontro con Gesù cambiò Zaccheo nel profondo! Si alzò e promise di dare metà dei suoi beni ai poveri e di restituire quattro volte tanto a chi aveva frodato. Tocca i 4 sacchetti!' },
      art: (d) => `<rect width="960" height="540" fill="#ecd7ad"/><rect y="430" width="960" height="110" fill="#b88a5a"/>` +
        J(300, 445, 1.35) +
        zac(450, 448, 1.05, { armR: 'M12 -66 Q26 -82 32 -96' }) +
        B.crowd(650, 412, 3, 2, .85, 52) +
        [520, 580, 640, 700].map((bx, i) => `<g class="piece${d ? ' off' : ''}" data-act="bag" tabindex="0" role="button" aria-label="gift bag ${i + 1}">
          ${d ? '' : `<circle class="ring" cx="${bx}" cy="340" r="24" fill="none" stroke="#fff" stroke-width="3"/>`}
          <ellipse cx="${bx}" cy="346" rx="16" ry="18" fill="#d4a72c" stroke="#7a4c15" stroke-width="2"/>
          <path d="M${bx - 7} 329 h14" stroke="#8f2d2d" stroke-width="3"/>
        </g>`).join(''),
      quiz: {
        q: { en: 'How much did Zacchaeus promise to pay back anyone he had cheated?', it: 'Quanto promise Zaccheo di restituire a chi aveva frodato?' },
        o: [
          { en: 'Four times the amount', it: 'Il quadruplo (quattro volte)' },
          { en: 'Just half', it: 'Solo la metà' },
          { en: 'Nothing at all', it: 'Niente' }
        ],
        a: 0
      }
    },

    { key: 'saved', v: ['l1910'],
      t: { en: 'Found by Jesus', it: 'Trovato da Gesù' },
      n: { en: 'Jesus smiled and said, “Today salvation has come to this house” (19:9). No matter how far off track someone has gone, Jesus came to seek and save the lost.',
           it: 'Gesù disse con gioia: «Oggi la salvezza è entrata in questa casa» (19:9). Non importa quanto qualcuno si sia allontanato: Gesù è venuto a cercare e salvare chi era perduto.' },
      art: () => JERICHO_BG({ sky: 'dusk', sunX: 810, sunY: 165 }) +
        SYCAMORE(740, 455) +
        `<g class="bob">${J(390, 470, 1.38, { armR: 'M12 -66 Q26 -72 34 -78' })}</g>` +
        zac(500, 474, 1.0, { flip: 1 }),
      quiz: {
        memory: 1,
        q: { en: 'For the Son of Man came to seek and to ____ the lost.', it: 'Perché il Figlio dell’uomo è venuto per cercare e ____ ciò che era perduto.' },
        o: [{ en: 'save', it: 'salvare' }, { en: 'hide', it: 'nascondere' }, { en: 'count', it: 'contare' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>Tax collectors in Jericho.</b> Jericho was a wealthy trade city, so tax collectors there were often rich—and deeply resented when they overcharged people. Repaying four times the stolen amount went even beyond the Old Testament restitution law (Exodus 22:1; Numbers 5:7).</p>
<p><b>Sycamore-fig tree.</b> Unlike North American sycamores, the Palestinian sycamore-fig had a short trunk and wide, low horizontal branches, making it easy to climb.</p>`,
    it: `<p><b>I pubblicani a Gerico.</b> Gerico era una città commerciale molto ricca, quindi gli esattori delle tasse erano spesso benestanti e malvisti quando chiedevano più del dovuto. Restituire il quadruplo superava persino ciò che richiedeva la legge (Esodo 22:1; Numeri 5:7).</p>
<p><b>Il sicomoro.</b> Il sicomoro biblico è una pianta di fico dai rami bassi e robusti, molto facile da scalare.</p>`
  },
  living: {
    title: { en: 'Fourfold Sorry', it: 'Scusa moltiplicata per quattro' },
    verse: { en: 'Luke 19:8', it: 'Luca 19:8' },
    story: {
      en: 'During board-game night, Noah secretly peeked at the extra-points pile and took two bonus tokens he hadn’t earned. Nobody noticed, so he won—until the victory felt heavy in his chest during bedtime reading about Zacchaeus. In Luke 19:8, Zacchaeus didn’t just mumble “my bad”; he owned up and paid back four times what he took! The next morning Noah walked into the kitchen, handed his little sister his favorite shiny marble and an extra turn on his bike, and confessed the cheat. His sister grinned—and Noah’s heart felt lighter than air.',
      it: 'Durante una serata di giochi in famiglia, Noè sbirciò di nascosto e prese due gettoni extra che non aveva guadagnato. Nessuno se ne accorse e vinse lui — ma quella vittoria gli pesava sul cuore mentre leggeva la storia di Zaccheo. In Luca 19:8 Zaccheo non disse solo «scusate», ma restituì quattro volte tanto! La mattina dopo Noè andò dalla sorellina, confessò l’imbroglio e le regalò la sua biglia preferita più un giro extra sulla sua bicicletta. Sua sorella sorrise felice, e il cuore di Noè si sentì subito leggero.'
    },
    tryIt: {
      en: 'If you took something unfair or hurt someone’s feelings, admit it honestly and do something extra kind to make it right.',
      it: 'Se hai sbagliato verso qualcuno, chiedi scusa con sincerità e aggiungi un gesto generoso per riparare.'
    }
  }
});
}
