/* The Birth of Jesus — Luke 1–2, Matthew 2 */
{
const B = window.BA, P = B.person;
const MT = { en: 'Matthew ', it: 'Matteo ' };
const mary = (x, y, s, o = {}) => P({ x, y, s, tunic: '#d8b98a', veil: '#3d6fa0', robe: 1, skin: '#c48654', ...o });
const josephF = (x, y, s, o = {}) => P({ x, y, s, tunic: '#7a5a3a', hair: '#3b2414', beard: 1, robe: 1, skin: '#b98256',
  under: '<path d="M-24 -112 L-23 2" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>', ...o });
const BABY = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="20" ry="9" fill="#f3ede1" stroke="#d6cbb4" stroke-width="2"/><path d="M-12 -6 l6 12 M0 -8 l6 14 M10 -7 l4 12" stroke="#d6cbb4" stroke-width="2"/><circle cx="-18" cy="-2" r="7" fill="#c98b5b"/></g>`;
const MANGER = (x, y) => `<path d="M${x - 50} ${y - 40} h100 l-12 40 h-76z" fill="#9a8f80" stroke="#6b6155" stroke-width="3"/><path d="M${x - 44} ${y - 40} q20 -10 44 -2 q24 -10 44 2" fill="#d9b44a"/>`;
const ROOM = `<rect width="960" height="540" fill="#d9bf90"/><rect y="440" width="960" height="100" fill="#a8845a"/><path d="M0 440 H960" stroke="#8a6a44" stroke-width="4"/>`;
const magus = (x, y, s, c, o = {}) => P({ x, y, s, tunic: c, hair: '#1e1408', beard: 1, robe: 1, ...o, over: `<path d="M-14 -94 Q0 -116 14 -94Z" fill="${c}"/><path d="M-14 -94 h28" stroke="#e0b23c" stroke-width="3"/>` + (o.over || '') });
const MAGI_C = ['#7a2a5a', '#2f5d7a', '#8a6a1a', '#3f6a4a'];
const GIFTS = [{ c: '#e0b23c', name: { en: 'Gold', it: 'Oro' } }, { c: '#c9a26a', name: { en: 'Frankincense', it: 'Incenso' } }, { c: '#7a4a3a', name: { en: 'Myrrh', it: 'Mirra' } }];

B.register({
  id: 'birth',
  title: { en: 'The Birth of Jesus', it: 'La nascita di Gesù' },
  ref: { en: 'Luke 1–2; Matthew 2', it: 'Luca 1-2; Matteo 2' },
  book: { en: 'Luke ', it: 'Luca ' },
  cover: 3,
  V: {
    l131: { r: '1:31', en: 'You will conceive and give birth to a son, and you are to call him Jesus.', it: 'Ecco, tu concepirai e partorirai un figlio, e gli porrai nome Gesù.' },
    l27: { r: '2:7b', en: '…She wrapped him in cloths and placed him in a manger, because there was no guest room available for them.', it: '…lo fasciò e lo coricò in una mangiatoia, perché non c’era posto per loro nell’albergo.' },
    l211: { r: '2:11', en: 'Today in the town of David a Saviour has been born to you; he is the Messiah, the LORD.', it: 'Oggi, nella città di Davide, è nato per voi un Salvatore, che è Cristo, il Signore.' },
    m22: { b: MT, r: '2:2b', en: '…We saw his star when it rose and have come to worship him.', it: '…Poiché noi abbiamo visto la sua stella in Oriente e siamo venuti per adorarlo.' },
    m211: { b: MT, r: '2:11a', en: 'On coming to the house, they saw the child with his mother Mary, and they bowed down and worshipped him…', it: 'Entrati nella casa, videro il bambino con Maria, sua madre; prostratisi, lo adorarono…' }
  },
  scenes: [
    { key: 'gabriel', task: 1, v: ['l131'], redrawOnDone: 1,
      t: { en: 'The angel visits Mary', it: 'L’angelo visita Maria' },
      n: { en: 'God sent the angel Gabriel to Nazareth, a town in Galilee, to a young woman named Mary. She was pledged to be married to a man named Joseph, from the family of King David (Luke 1:26–27). Tap the light to hear the angel’s message.',
           it: 'Dio mandò l’angelo Gabriele a Nazaret, una città della Galilea, da una giovane di nome Maria. Era fidanzata con un uomo di nome Giuseppe, della famiglia del re Davide (Luca 1:26-27). Tocca la luce per ascoltare il messaggio dell’angelo.' },
      nDone: { en: 'The angel told Mary not to be afraid, because nothing is impossible with God (1:30, 37). Mary answered that she was the Lord’s servant, ready for whatever he said (1:38).', it: 'L’angelo disse a Maria di non temere, perché nulla è impossibile a Dio (1:30, 37). Maria rispose che era la serva del Signore, pronta a ciò che egli aveva detto (1:38).' },
      art: (d) => ROOM + `<rect x="120" y="120" width="160" height="140" fill="#8fc6e8" stroke="#7a5230" stroke-width="8"/><path d="M120 230 Q200 200 280 226 V260 H120Z" fill="#c9a56a"/><rect x="700" y="360" width="140" height="80" fill="#8a5a2b"/><path d="M740 360 v-30 h16 v30" fill="#c99b62"/>` +
        mary(420, 470, 1.4, d ? { armR: 'M12 -66 Q20 -60 6 -54', armL: 'M-12 -66 Q-20 -60 -6 -54' } : {}) +
        `<g data-act="light" tabindex="0" role="button" aria-label="angel">${B.angel(640, 260, d ? 150 : 110)}${d ? '' : '<circle class="ring" cx="640" cy="260" r="90" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="540" y="160" width="200" height="200" fill="transparent"/></g>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'light') { a.fx('sparkle', 640, 260); a.done({ en: 'You will give birth to a son, and you are to call him Jesus.', it: 'Partorirai un figlio e gli porrai nome Gesù.' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the light', it: 'Tocca la luce' })}</span>`,
      quiz: { q: { en: 'What name did the angel say the baby should have?', it: 'Quale nome disse l’angelo di dare al bambino?' }, o: [{ en: 'John', it: 'Giovanni' }, { en: 'David', it: 'Davide' }, { en: 'Jesus', it: 'Gesù' }], a: 2 } },

    { key: 'journey', ...B.steps({ act: 'walk', n: 4, sfx: 'step', label: { en: 'Tap Joseph and Mary to walk', it: 'Tocca Giuseppe e Maria per camminare' }, done: { en: 'They reached Bethlehem!', it: 'Sono arrivati a Betlemme!' },
        update: (a, k) => { a.$('#jm').style.transform = `translateX(${k * 130}px)`; a.fx('dust', 80 + k * 130, 486); } }),
      t: { en: 'The journey to Bethlehem', it: 'Il viaggio a Betlemme' },
      n: { en: 'Caesar Augustus ordered a census of the whole Roman world (Luke 2:1). So Joseph went up from Nazareth in Galilee to Bethlehem, the town of David, with Mary, who was expecting a child (2:4–5). It was a long walk, more than 100 km.',
           it: 'Cesare Augusto ordinò un censimento di tutto l’impero (Luca 2:1). Così Giuseppe salì da Nazaret, in Galilea, a Betlemme, la città di Davide, con Maria che era incinta (2:4-5). Era un lungo cammino, più di 100 km.' },
      art: (d, a) => { const k = B.k(d, a, 4);
        return B.SKY() + B.HILLS + B.FLOOR + `<g transform="translate(760 330)"><path d="M0 0 v-40 h60 v40z M70 0 v-30 h50 v30z M30 -40 v-24 h40 v24z" fill="#e6d6b2"/></g>` +
          `<g id="jm" data-act="walk" tabindex="0" role="button" aria-label="Joseph and Mary" style="transition:transform .8s ease;transform:translateX(${k * 130}px)"><rect x="40" y="340" width="150" height="160" fill="transparent"/>${josephF(80, 486, 1.2)}${mary(150, 490, 1.15)}</g>`; },
      quiz: { q: { en: 'Which town did Joseph and Mary travel to?', it: 'In quale città si recarono Giuseppe e Maria?' }, o: [{ en: 'Jerusalem', it: 'Gerusalemme' }, { en: 'Bethlehem', it: 'Betlemme' }, { en: 'Nazareth', it: 'Nazaret' }], a: 1 } },

    { key: 'manger', task: 1, v: ['l27'], redrawOnDone: 1,
      t: { en: 'Born in Bethlehem', it: 'Nato a Betlemme' },
      n: { en: 'While they were in Bethlehem, the time came for the baby to be born, and Mary gave birth to her firstborn son (Luke 2:6–7). Tap the manger to lay baby Jesus in it.',
           it: 'Mentre erano a Betlemme, venne per Maria il tempo del parto, e diede alla luce il suo figlio primogenito (Luca 2:6-7). Tocca la mangiatoia per deporvi il piccolo Gesù.' },
      art: (d) => ROOM + `<path d="M600 440 V260 Q700 220 800 260 V440Z" fill="#8a6a44" opacity=".5"/><circle cx="160" cy="210" r="10" fill="#f6b84a"/><path d="M150 220 h20 v14 h-20z" fill="#9a8f80"/>` +
        josephF(320, 470, 1.35) + mary(440, 476, 1.3, d ? {} : { armL: 'M-12 -66 Q-4 -52 8 -50', armR: 'M12 -66 Q4 -52 -8 -50', over: `<g transform="translate(0 -52) scale(.7)"><ellipse rx="20" ry="9" fill="#f3ede1"/><circle cx="-18" cy="-2" r="7" fill="#c98b5b"/></g>` }) +
        `<g data-act="manger" tabindex="0" role="button" aria-label="manger">${MANGER(640, 470)}${d ? BABY(640, 428, 1.2) : '<circle class="ring" cx="640" cy="440" r="70" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="580" y="400" width="120" height="80" fill="transparent"/></g>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'manger') { a.sfx('win'); a.fx('sparkle', 640, 428); a.done({ en: 'Wrapped in cloths and lying in a manger.', it: 'Fasciato e coricato in una mangiatoia.' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the manger', it: 'Tocca la mangiatoia' })}</span>`,
      quiz: { q: { en: 'Where did Mary lay baby Jesus?', it: 'Dove coricò Maria il piccolo Gesù?' }, o: [{ en: 'In a manger', it: 'In una mangiatoia' }, { en: 'In a palace bed', it: 'In un letto del palazzo' }, { en: 'In a basket on the river', it: 'In un cesto sul fiume' }], a: 0 } },

    { key: 'shepherds', task: 1, v: ['l211'], redrawOnDone: 1,
      t: { en: 'Angels and shepherds', it: 'Angeli e pastori' },
      n: { en: 'That night, shepherds were living out in the fields nearby, keeping watch over their flocks. An angel of the Lord appeared, the glory of the Lord shone around them, and they were terrified (Luke 2:8–9). The angel told them the good news, and gave them a sign: a baby wrapped in cloths and lying in a manger (2:10–12). Tap the sky!',
           it: 'Quella notte, nei campi vicini, c’erano dei pastori che vegliavano sul loro gregge. Un angelo del Signore si presentò a loro, la gloria del Signore risplendé intorno a loro ed essi ebbero gran timore (Luca 2:8-9). L’angelo annunciò loro la buona notizia e diede un segno: un bambino fasciato e coricato in una mangiatoia (2:10-12). Tocca il cielo!' },
      nDone: { en: 'Suddenly a great company of the heavenly host appeared with the angel, praising God (2:13–14). The shepherds hurried off and found Mary, Joseph and the baby lying in the manger (2:16).', it: 'A un tratto, con l’angelo apparve una moltitudine dell’esercito celeste che lodava Dio (2:13-14). I pastori andarono in fretta e trovarono Maria, Giuseppe e il bambino coricato nella mangiatoia (2:16).' },
      art: (d) => B.SKY({ sky: 'night', far: false }) + `<path d="M0 380 Q480 330 960 390 V540 H0Z" fill="#3a4a3a"/><g transform="translate(760 330)"><path d="M0 0 v-30 h50 v30z M60 0 v-24 h40 v24z" fill="#6b6a80"/></g>` +
        [[420, 470], [470, 486], [520, 462], [580, 482], [640, 470]].map(([x, y]) => `<use href="#sheep" x="${x}" y="${y}"/>`).join('') +
        P({ x: 160, y: 486, s: 1.2, tunic: '#8a5a3a', hair: '#2a1a0c', beard: 1, under: '<path d="M-24 -112 L-23 2" stroke="#7a5230" stroke-width="4"/>' }) + P({ x: 240, y: 490, s: 1.1, tunic: '#6a7a3a', hair: '#3b2414', beard: 1 }) + P({ x: 310, y: 494, s: .9, tunic: '#c9774a', hair: '#3b2414' }) +
        `<g data-act="sky" tabindex="0" role="button" aria-label="sky"><rect width="960" height="300" fill="transparent"/>${B.angel(520, 190, 130)}${d ? [[150, 90], [300, 60], [700, 70], [850, 110], [420, 50], [600, 40], [240, 150], [780, 170]].map(([x, y]) => B.angel(x, y, 50)).join('') : '<circle class="ring" cx="520" cy="190" r="100" fill="none" stroke="#fff" stroke-width="4"/>'}</g>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'sky') { a.fx('sparkle', 520, 190); a.done({ en: '“Glory to God in the highest heaven!” (2:14)', it: '«Gloria a Dio nei luoghi altissimi!» (2:14)' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the sky', it: 'Tocca il cielo' })}</span>`,
      quiz: { q: { en: 'What did the angel say the baby is?', it: 'Che cosa disse l’angelo del bambino?' }, o: [{ en: 'A Saviour, the Messiah, the LORD', it: 'Un Salvatore, Cristo, il Signore' }, { en: 'A new Roman emperor', it: 'Un nuovo imperatore romano' }, { en: 'A shepherd boy', it: 'Un piccolo pastore' }], a: 0 } },

    { key: 'magi', ...B.steps({ act: 'star', n: 3, sfx: 'sparkle', label: { en: 'Tap the star to follow it', it: 'Tocca la stella per seguirla' }, done: { en: 'The star stopped over the place where the child was!', it: 'La stella si fermò sopra il luogo dov’era il bambino!' },
        update: (a, k) => { a.$('#star').setAttribute('transform', `translate(${k * 170} ${k * 20})`); a.$('#caravan').style.transform = `translateX(${k * 150}px)`; } }),
      v: ['m22'],
      t: { en: 'Magi from the east', it: 'I magi dall’Oriente' },
      n: { en: 'After Jesus was born, Magi from the east came to Jerusalem asking where the new king of the Jews was (Matthew 2:1–2). The Bible doesn’t say how many Magi there were. The star they had seen went ahead of them until it stopped over the place where the child was (2:9).',
           it: 'Dopo la nascita di Gesù, dei magi d’Oriente arrivarono a Gerusalemme chiedendo dove fosse il re dei Giudei che era nato (Matteo 2:1-2). La Bibbia non dice quanti fossero i magi. La stella che avevano visto andava davanti a loro finché si fermò sopra il luogo dov’era il bambino (2:9).' },
      art: (d, a) => { const k = B.k(d, a, 3);
        return B.SKY({ sky: 'night', far: false, moonX: 120 }) + `<path d="M0 400 Q480 360 960 400 V540 H0Z" fill="#4a4560"/><g transform="translate(800 400)"><path d="M0 0 v-40 h60 v40z M70 0 v-30 h50 v30z M30 -40 v-24 h40 v24z" fill="#6b6a80"/></g>` +
          `<g id="star" data-act="star" tabindex="0" role="button" aria-label="star" transform="translate(${k * 170} ${k * 20})"><circle cx="300" cy="120" r="60" fill="url(#holy)"/><path class="twinkle" d="M300 92 l7 20 21 1 -17 12 6 20 -17 -12 -17 12 6 -20 -17 -12 21 -1z" fill="#fff6c8"/>${d ? '' : '<circle class="ring" cx="300" cy="120" r="50" fill="none" stroke="#fff" stroke-width="3"/>'}<rect x="240" y="60" width="120" height="120" fill="transparent"/></g>` +
          `<g id="caravan" style="transition:transform 1s ease;transform:translateX(${k * 150}px)">${[0, 1, 2, 3].map((i) => `<use href="#camel" transform="translate(${60 + i * 70} ${480 + (i % 2) * 8}) scale(.9)"/>${magus(40 + i * 70, 470 + (i % 2) * 8, .75, MAGI_C[i])}`).join('')}</g>`; },
      quiz: { q: { en: 'How many Magi does the Bible say there were?', it: 'Quanti magi erano secondo la Bibbia?' }, o: [{ en: 'Three', it: 'Tre' }, { en: 'Twelve', it: 'Dodici' }, { en: 'It doesn’t say', it: 'Non lo dice' }], a: 2,
        hint: { en: 'Read Matthew 2 carefully: it mentions three gifts, but never says how many Magi came.', it: 'Leggi bene Matteo 2: parla di tre doni, ma non dice mai quanti magi vennero.' } } },

    { key: 'gifts', ...B.steps({ act: 'gift', n: 3, sfx: 'sparkle', label: { en: 'Tap each gift', it: 'Tocca ogni dono' }, guard: (el) => !el.classList.contains('given'),
        update: (a, k, el) => { el.classList.add('given'); el.setAttribute('transform', `translate(${(520 - +el.dataset.x) * .6} -40)`); },
        msgs: GIFTS.map((g) => g.name), done: { en: 'Gold, frankincense and myrrh!', it: 'Oro, incenso e mirra!' } }),
      v: ['m211'],
      t: { en: 'Gifts for the child', it: 'Doni per il bambino' },
      n: { en: 'The Magi were overjoyed. They found Jesus in a house, not at the manger: by now he was a young child (Matthew 2:10–11). Then they opened their treasures and gave him gifts. Tap each gift.',
           it: 'I magi provarono una grandissima gioia. Trovarono Gesù in una casa, non nella mangiatoia: ormai era un bambino (Matteo 2:10-11). Poi aprirono i loro tesori e gli offrirono dei doni. Tocca ogni dono.' },
      art: (d, a) => ROOM + `<rect x="80" y="140" width="120" height="100" fill="#3a4a6a" stroke="#7a5230" stroke-width="8"/><circle cx="140" cy="170" r="6" fill="#fff6c8"/>` + mary(560, 470, 1.3) +
        P({ x: 520, y: 470, s: .62, tunic: '#efe6d2', hair: '#3b2414', skin: '#c98b5b' }) + josephF(660, 470, 1.3) +
        [0, 1, 2].map((i) => B.kneel({ x: 160 + i * 110, y: 478, s: 1.15, tunic: MAGI_C[i], hair: '#1e1408', skin: '#b57a4c' })).join('') +
        (d ? GIFTS.map((g, i) => `<rect x="${400 + i * 34}" y="440" width="26" height="26" rx="4" fill="${g.c}" stroke="#5a3d22" stroke-width="2"/>`).join('') :
          GIFTS.map((g, i) => `<g data-act="gift" data-drag="1" data-drop-x="480" data-drop-y="430" data-drop-r="170" data-x="${190 + i * 110}" tabindex="0" role="button" aria-label="${a.T(g.name)}" style="transition:transform .8s ease"><rect x="${172 + i * 110}" y="410" width="34" height="30" rx="5" fill="${g.c}" stroke="#5a3d22" stroke-width="2"/><rect x="${168 + i * 110}" y="404" width="42" height="10" rx="3" fill="${g.c}" stroke="#5a3d22" stroke-width="2"/><rect x="${150 + i * 110}" y="380" width="80" height="80" fill="transparent"/></g>`).join('')),
      quiz: { memory: 1, q: { en: '“Today in the town of David a ____ has been born to you; he is the Messiah, the LORD.”', it: '«Oggi, nella città di Davide, è nato per voi un ____, che è Cristo, il Signore».' }, o: [{ en: 'king', it: 're' }, { en: 'Saviour', it: 'Salvatore' }, { en: 'shepherd', it: 'pastore' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>Angels.</b> As elsewhere in the game, angels are shown only as light, because the Bible rarely describes what they look like.</p>
<p><b>No donkey, no innkeeper.</b> Luke doesn’t mention a donkey, an innkeeper or animals around the manger. The game shows Joseph and Mary walking, and a plain room with a manger (a feeding trough).</p>
<p><b>Guest room or inn?</b> The Greek word in Luke 2:7 can mean a guest room or a lodging place. The NIV says “no guest room”; the Nuova Riveduta says “nell’albergo”.</p>
<p><b>The Magi.</b> Matthew doesn’t say how many Magi came, or that they were kings. They found Jesus as a young child in a house (2:11), probably some time after his birth (see 2:16). So the game keeps the shepherds and the Magi in separate scenes.</p>
<p><b>Partial verses.</b> Some verses are shown in part (marked with “…” and a letter after the number, like 2:7b), because only part of the text could be retrieved. Read the full verses together in your Bible.</p>`,
    it: `<p><b>Gli angeli.</b> Come nel resto del gioco, gli angeli sono mostrati solo come luce, perché la Bibbia raramente ne descrive l’aspetto.</p>
<p><b>Niente asino, niente locandiere.</b> Luca non parla di un asino, di un locandiere o di animali intorno alla mangiatoia. Il gioco mostra Giuseppe e Maria che camminano e una stanza semplice con una mangiatoia.</p>
<p><b>Stanza per gli ospiti o albergo?</b> La parola greca in Luca 2:7 può indicare una stanza per gli ospiti o un alloggio. La NIV dice «no guest room»; la Nuova Riveduta dice «nell’albergo».</p>
<p><b>I magi.</b> Matteo non dice quanti fossero i magi, né che fossero re. Trovarono Gesù bambino in una casa (2:11), probabilmente qualche tempo dopo la nascita (vedi 2:16). Per questo il gioco tiene i pastori e i magi in scene separate.</p>
<p><b>Versetti parziali.</b> Alcuni versetti sono mostrati in parte (segnati con «…» e una lettera dopo il numero, come 2:7b), perché è stato possibile recuperarne solo una parte. Leggete i versetti completi insieme nella vostra Bibbia.</p>`
  },
  living: {
    title: { en: 'Making Room at the Lunch Table', it: 'Fare posto a tavola' },
    verse: { en: 'Luke 2:7b, 11', it: 'Luca 2:7b, 11' },
    story: {
      en: 'On the noisy Friday before Christmas break, every bench in the school lunchroom was packed with paper snowflakes and giggling friends. Then Clara spotted a new student standing shyly by the trash bin holding his tray with nowhere to sit. She remembered Luke 2:7: when Jesus our Saviour was born (2:11), there was no guest room for him at all, yet he still came to welcome everyone! Clara slid her backpack onto the floor, scooted over, and waved him right beside her. Making room for someone new is one of the best gifts we can give King Jesus all year round!',
      it: 'Il venerdì prima delle vacanze di Natale, ogni panca della mensa era piena di fiocchi di neve di carta e risate. Poi Clara vide un compagno nuovo fermo vicino alla porta con il vassoio in mano, senza un posto dove sedersi. Ricordò Luca 2:7: quando Gesù nostro Salvatore nacque (2:11), non c’era posto per loro, eppure lui venne ad accogliere tutti! Clara spostò subito lo zaino a terra, si strinse un po’ e gli fece cenno di sedersi accanto a lei. Fare posto a chi è solo è uno dei doni più belli che possiamo offrire a Gesù tutto l’anno!'
    },
    tryIt: {
      en: 'Notice someone sitting or playing alone today and make room for them with a warm smile.',
      it: 'Nota chi oggi è seduto o gioca da solo e fagli posto accanto a te con un sorriso.'
    }
  }
});
}
