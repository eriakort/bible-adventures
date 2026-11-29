/* Jesus Heals — Mark 2, Mark 5, Luke 17, Mark 10 */
{
const B = window.BA, P = B.person, J = B.jesus;
const LK = { en: 'Luke ', it: 'Luca ' };
const MAT = (x, y, w = 90) => `<rect x="${x - w / 2}" y="${y - 8}" width="${w}" height="14" rx="4" fill="#c9b48a" stroke="#8a6a44" stroke-width="2"/>`;
const lying = (x, y, tunic = '#8a6a4a', skin = '#c48654', hair = '#2a1a0c') => `<ellipse cx="${x + 10}" cy="${y - 8}" rx="36" ry="9" fill="${tunic}"/><circle cx="${x - 30}" cy="${y - 10}" r="9" fill="${skin}"/><path d="M${x - 39} ${y - 12} q9 -10 18 0" fill="${hair}"/>`;
/* A first-century house in Capernaum: stone walls and a flat roof of beams and packed earth. */
function house(k) {
  const w = [0, 30, 60, 90, 90][k];
  return `<rect x="160" y="200" width="640" height="300" fill="#c9a26a"/><rect x="180" y="230" width="600" height="270" fill="#e8d2a6"/>
  <path d="M140 200 H${480 - w} M${480 + w} 200 H820" stroke="#7a5230" stroke-width="22"/><path d="M140 186 H${480 - w} M${480 + w} 186 H820" stroke="#a8845a" stroke-width="10"/>
  ${w ? `<path d="M${480 - w} 176 l-8 -10 M${480 + w} 176 l8 -10" stroke="#a8845a" stroke-width="6"/>` : ''}`;
}
const FRIENDS = (k) => [[400, 180], [440, 176], [520, 176], [560, 180]].map(([x, y], i) => P({ x, y, s: .75, tunic: B.PALETTE[i + 1], hair: '#2a1a0c', beard: 1, armL: 'M-12 -66 Q-4 -50 4 -44', armR: 'M12 -66 Q4 -50 -4 -44' })).join('');
const LEPERS = (healed, back) => Array.from({ length: 10 }, (_, i) => { const x = 420 + (i % 5) * 70 + (i > 4 ? 30 : 0), y = 420 + (i > 4 ? 40 : 0);
  if (back && i === 9) return '';
  return P({ x: healed ? x + 260 : x, y, s: .85, tunic: healed ? B.PALETTE[i % 8] : '#9a8f80', hair: '#3b2414', beard: 1, skin: '#c48654',
    over: healed ? '' : '<circle cx="-18" cy="-44" r="2" fill="#efe9df"/><circle cx="20" cy="-48" r="2" fill="#efe9df"/><circle cx="4" cy="-82" r="1.6" fill="#efe9df"/>' }); }).join('');

B.register({
  id: 'heals',
  title: { en: 'Jesus Heals', it: 'Gesù guarisce' },
  ref: { en: 'Mark 2, 5, 10; Luke 17', it: 'Marco 2, 5, 10; Luca 17' },
  book: { en: 'Mark ', it: 'Marco ' },
  cover: 4,
  V: {
    h25: { r: '2:5', en: 'When Jesus saw their faith, he said to the paralysed man, ‘Son, your sins are forgiven.’', it: 'Gesù, veduta la loro fede, disse al paralitico: «Figliolo, i tuoi peccati sono perdonati».' },
    h212: { r: '2:12', en: 'He got up, took his mat and walked out in full view of them all. This amazed everyone and they praised God, saying, ‘We have never seen anything like this!’', it: 'Ed egli si alzò e, preso subito il lettuccio, se ne andò via in presenza di tutti; sicché tutti si stupivano e glorificavano Dio, dicendo: «Una cosa così non l’abbiamo mai vista».' },
    h534: { r: '5:34b', en: '…‘Daughter, your faith has healed you. Go in peace and be freed from your suffering.’', it: '…«Figliola, la tua fede ti ha salvata; va’ in pace e sii guarita dal tuo male».' },
    h541: { r: '5:41b', en: '…‘Talitha koum!’ (which means ‘Little girl, I say to you, get up!’).', it: '…«Talità cum!», che tradotto vuol dire: «Ragazza, ti dico: àlzati!»' },
    h15: { b: LK, r: '17:15', en: 'One of them, when he saw he was healed, came back, praising God in a loud voice.', it: 'Uno di loro, vedendo che era guarito, tornò indietro, glorificando Dio ad alta voce;' },
    h16: { b: LK, r: '17:16', en: 'He threw himself at Jesus’ feet and thanked him – and he was a Samaritan.', it: 'e si gettò ai piedi di Gesù con la faccia a terra, ringraziandolo. Or questi era un Samaritano.' },
    h51: { r: '10:51', en: '‘What do you want me to do for you?’ Jesus asked him. The blind man said, ‘Rabbi, I want to see.’', it: '«Che cosa vuoi che ti faccia?» Il cieco gli rispose: «Rabbunì, che io recuperi la vista».' },
    h52: { r: '10:52', en: '‘Go,’ said Jesus, ‘your faith has healed you.’ Immediately he received his sight and followed Jesus along the road.', it: '«Va’, la tua fede ti ha salvato». In quell’istante egli recuperò la vista e lo seguiva per la via.' }
  },
  scenes: [
    { key: 'roof', ...B.steps({ act: 'roof', n: 4, sfx: 'step', btn: (k) => k < 3 ? { en: 'Dig through the roof', it: 'Scoperchia il tetto' } : { en: 'Lower the mat', it: 'Cala il lettuccio' },
        update: (a, k) => { a.$('#hs').innerHTML = house(k); a.fx('dust', 480, 195); if (k >= 4) { a.sfx('sparkle'); a.$('#man').setAttribute('transform', 'translate(0 270)'); } },
        msgs: [null, null, { en: 'There’s a hole big enough now!', it: 'Ora l’apertura è abbastanza grande!' }], done: { en: '“Get up, take your mat and go home.” (2:11)', it: '«Àlzati, prendi il tuo lettuccio e vattene a casa tua». (2:11)' } }),
      v: ['h25'], vDone: ['h212'],
      t: { en: 'Through the roof', it: 'Attraverso il tetto' },
      n: { en: 'Jesus was teaching in a house in Capernaum, and so many people came that there was no room left, not even outside the door. Four men brought a paralysed man on a mat. They couldn’t get near Jesus because of the crowd, so they made an opening in the roof above him and lowered the mat (Mark 2:1–4).',
           it: 'Gesù insegnava in una casa a Capernaum, e c’era così tanta gente che non c’era più posto, neppure davanti alla porta. Quattro uomini portarono un paralitico su un lettuccio. Non potendo avvicinarsi a Gesù a causa della folla, scoperchiarono il tetto sopra di lui e calarono il lettuccio (Marco 2:1-4).' },
      art: (d, a) => { const k = B.k(d, a, 4);
        return B.SKY({ far: false }) + `<path d="M0 480 H960 V540 H0Z" fill="url(#fl)"/><g id="hs">${house(k)}</g>` + B.crowd(200, 420, 8, 4, .6, 30) + B.crowd(560, 420, 7, 4, .6, 30) + J(480, 480, 1.05) + FRIENDS() +
          `<g id="man" transform="translate(0 ${k >= 4 ? 270 : 0})" style="transition:transform 1.4s ease">${MAT(480, 170, 100)}${lying(490, 168)}<path d="M430 170 V${k >= 4 ? -100 : 140} M530 170 V${k >= 4 ? -100 : 140}" stroke="#8a6a44" stroke-width="2"/></g>`; },
      quiz: { q: { en: 'How did the four friends bring the man to Jesus?', it: 'Come portarono i quattro amici l’uomo da Gesù?' }, o: [{ en: 'Through the front door', it: 'Dalla porta principale' }, { en: 'Through an opening in the roof', it: 'Da un’apertura nel tetto' }, { en: 'Through a window', it: 'Da una finestra' }], a: 1 } },

    { key: 'cloak', task: 1, v: ['h534'], redrawOnDone: 1,
      t: { en: 'She touched his cloak', it: 'Toccò il suo mantello' },
      n: { en: 'A woman had been ill with bleeding for twelve years. She had spent all she had on doctors, but she only got worse (Mark 5:25–26). She thought that if she could just touch his clothes, she would be healed (5:28). Tap the edge of Jesus’ cloak.',
           it: 'Una donna era malata di perdite di sangue da dodici anni. Aveva speso tutto per i medici, ma peggiorava sempre (Marco 5:25-26). Pensava che, se fosse riuscita a toccare almeno le sue vesti, sarebbe guarita (5:28). Tocca il lembo del mantello di Gesù.' },
      nDone: { en: 'Immediately she was healed. Jesus stopped and asked who had touched his clothes. The woman came, trembling with fear, fell at his feet and told him the whole truth (5:29–33). Jesus said to her:', it: 'Subito fu guarita. Gesù si fermò e chiese chi avesse toccato le sue vesti. La donna, piena di paura e tremante, si gettò ai suoi piedi e gli disse tutta la verità (5:29-33). Gesù le disse:' },
      art: (d) => B.SKY() + `<path d="M0 380 H960 V540 H0Z" fill="url(#fl)"/><rect x="0" y="250" width="960" height="130" fill="#d9bf90"/>` + B.crowd(60, 400, 9, 3, .75, 40) + B.crowd(600, 400, 8, 3, .75, 40) +
        J(480, 490, 1.35, { armL: d ? 'M-12 -66 Q-26 -60 -34 -52' : undefined }) + `<g data-act="cloak" tabindex="0" role="button" aria-label="cloak">${d ? '' : '<circle class="ring" cx="460" cy="470" r="40" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="420" y="440" width="70" height="60" fill="transparent"/></g>` +
        (d ? P({ x: 380, y: 496, s: 1.2, tunic: '#c9774a', veil: '#5b7fa6', robe: 1 }) : B.kneel({ x: 380, y: 496, s: 1.3, tunic: '#c9774a', hair: '#5b7fa6', skin: '#c48654', beard: 0 })),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'cloak') { a.fx('sparkle', 460, 470); a.done({ en: 'She was healed at once!', it: 'Fu guarita all’istante!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the edge of the cloak', it: 'Tocca il lembo del mantello' })}</span>`,
      quiz: { q: { en: 'How long had the woman been ill?', it: 'Da quanto tempo era malata la donna?' }, o: [{ en: 'Twelve years', it: 'Dodici anni' }, { en: 'Two weeks', it: 'Due settimane' }, { en: 'Forty years', it: 'Quarant’anni' }], a: 0 } },

    { key: 'jairus', task: 1, v: ['h541'], redrawOnDone: 1,
      t: { en: '“Little girl, get up!”', it: '«Ragazza, àlzati!»' },
      n: { en: 'Jairus, a leader of the synagogue, begged Jesus to come, because his little daughter was dying (Mark 5:22–23). Then messengers came to say she had died. Jesus told Jairus not to be afraid, but just to believe (5:35–36). He went in with the girl’s parents and Peter, James and John, and took her by the hand (5:37–41). Tap her hand.',
           it: 'Iairo, uno dei capi della sinagoga, supplicò Gesù di venire, perché la sua figlioletta stava morendo (Marco 5:22-23). Poi arrivarono dei messaggeri a dire che era morta. Gesù disse a Iairo di non temere, ma soltanto di credere (5:35-36). Entrò con i genitori della bambina e con Pietro, Giacomo e Giovanni, e la prese per mano (5:37-41). Tocca la sua mano.' },
      nDone: { en: 'Immediately the girl stood up and began to walk around. She was twelve years old. Everyone was completely astonished, and Jesus told them to give her something to eat (5:42–43).', it: 'Subito la ragazza si alzò e camminava; aveva dodici anni. Tutti furono presi da grande stupore, e Gesù disse di darle da mangiare (5:42-43).' },
      art: (d) => `<rect width="960" height="540" fill="#e2c99a"/><rect y="440" width="960" height="100" fill="#a8845a"/><rect x="760" y="120" width="120" height="110" fill="#8fc6e8" stroke="#7a5230" stroke-width="8"/>` +
        P({ x: 120, y: 470, s: 1.2, tunic: '#5a4a6a', hair: '#2a1a0c', beard: 1, robe: 1 }) + P({ x: 200, y: 474, s: 1.15, tunic: '#b98a6a', veil: '#7a5a3a', robe: 1 }) +
        [0, 1, 2].map((i) => P({ x: 700 + i * 70, y: 476, s: 1.1, tunic: B.PALETTE[i], hair: '#2a1a0c', beard: 1 })).join('') + J(380, 470, 1.3, { armR: 'M12 -66 Q30 -50 44 -40' }) +
        (d ? P({ x: 480, y: 470, s: .95, tunic: '#efe2b8', hair: '#4a2a14', skin: '#c98b5b', armL: 'M-12 -66 Q-30 -54 -46 -46' }) :
          `${MAT(500, 440, 140)}<g data-act="hand" tabindex="0" role="button" aria-label="hand"><circle class="ring" cx="440" cy="420" r="40" fill="none" stroke="#fff" stroke-width="4"/><rect x="400" y="390" width="80" height="60" fill="transparent"/></g>${lying(510, 438, '#efe2b8', '#c98b5b', '#4a2a14')}`),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'hand') { a.fx('sparkle', 440, 420); a.done({ en: 'She stood up and walked!', it: 'Si alzò e camminava!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the girl’s hand', it: 'Tocca la mano della ragazza' })}</span>`,
      quiz: { q: { en: 'How old was Jairus’s daughter?', it: 'Quanti anni aveva la figlia di Iairo?' }, o: [{ en: 'Five', it: 'Cinque' }, { en: 'Twelve', it: 'Dodici' }, { en: 'Twenty', it: 'Venti' }], a: 1 } },

    { key: 'ten', ...B.steps({ act: 'ten', n: 2, sfx: 'sparkle', btn: (k) => k ? { en: 'Who comes back?', it: 'Chi torna indietro?' } : { en: '“Go, show yourselves to the priests”', it: '«Andate a mostrarvi ai sacerdoti»' },
        update: (a, k) => { a.$('#lep').innerHTML = LEPERS(1, k >= 2) + (k >= 2 ? B.kneel({ x: 290, y: 486, s: 1.1, tunic: B.PALETTE[1], hair: '#3b2414', skin: '#c48654' }).replace('scale(1.1)', 'scale(-1.1 1.1)') : ''); a.fx('sparkle', k === 1 ? 580 : 290, 440); },
        msgs: [{ en: 'As they went, they were healed (17:14)!', it: 'Mentre andavano, furono purificati (17:14)!' }], done: { en: 'Only one came back to say thank you.', it: 'Solo uno tornò a ringraziare.' } }),
      v: ['h15', 'h16'],
      t: { en: 'Ten men, one thank you', it: 'Dieci uomini, un solo grazie' },
      n: { en: 'On the way to Jerusalem, ten men with leprosy met Jesus. They stood at a distance and called out, asking him to have pity on them (Luke 17:11–13). Jesus told them to go and show themselves to the priests (17:14). Tap the button.',
           it: 'Sulla via verso Gerusalemme, dieci lebbrosi andarono incontro a Gesù. Si fermarono a distanza e gridarono, chiedendogli di avere pietà di loro (Luca 17:11-13). Gesù disse loro di andare a mostrarsi ai sacerdoti (17:14). Tocca il pulsante.' },
      art: (d, a) => { const k = B.k(d, a, 2);
        return B.SKY() + B.HILLS + B.FLOOR + J(200, 490, 1.3, { armR: 'M12 -66 Q28 -70 36 -66' }) + P({ x: 110, y: 494, s: 1.15, tunic: B.PALETTE[0], hair: '#2a1a0c', beard: 1 }) +
          `<g id="lep">${LEPERS(k >= 1, k >= 2)}${k >= 2 ? B.kneel({ x: 290, y: 486, s: 1.1, tunic: B.PALETTE[1], hair: '#3b2414', skin: '#c48654' }).replace('scale(1.1)', 'scale(-1.1 1.1)') : ''}</g>`; },
      quiz: { q: { en: 'How many of the ten men came back to thank Jesus?', it: 'Quanti dei dieci uomini tornarono a ringraziare Gesù?' }, o: [{ en: 'All ten', it: 'Tutti e dieci' }, { en: 'Only one', it: 'Solo uno' }, { en: 'Five', it: 'Cinque' }], a: 1 } },

    { key: 'bartimaeus', task: 1, v: ['h51'], vDone: ['h52'], redrawOnDone: 1,
      t: { en: 'Blind Bartimaeus', it: 'Il cieco Bartimeo' },
      n: { en: 'As Jesus was leaving Jericho with a large crowd, a blind man, Bartimaeus, was sitting by the road begging. When he heard it was Jesus, he shouted to Jesus, Son of David, to have mercy on him. Many told him to be quiet, but he shouted all the more (Mark 10:46–48). Jesus stopped and called him. Bartimaeus threw his cloak aside, jumped up and came (10:49–50). Tap Bartimaeus.',
           it: 'Mentre Gesù usciva da Gerico con una grande folla, un cieco, Bartimeo, sedeva lungo la strada a mendicare. Quando sentì che era Gesù, si mise a gridare a Gesù, Figlio di Davide, di avere pietà di lui. Molti lo sgridavano perché tacesse, ma lui gridava ancora più forte (Marco 10:46-48). Gesù si fermò e lo chiamò. Bartimeo gettò via il mantello, balzò in piedi e venne (10:49-50). Tocca Bartimeo.' },
      art: (d) => B.SKY() + `<path d="M0 360 Q480 320 960 360 V540 H0Z" fill="url(#fl)"/><g transform="translate(760 360)"><path d="M0 0 v-60 h120 v60z M20 -60 v-30 h80 v30z" fill="#e6d6b2"/></g>` + B.bush(80, 400, 40) +
        B.crowd(560, 420, 8, 3, .7, 40) + J(470, 490, 1.3) +
        (d ? P({ x: 300, y: 494, s: 1.25, tunic: '#a35b3a', hair: '#5a3418', beard: 1, armR: 'M12 -66 Q26 -80 28 -100', armL: 'M-12 -66 Q-26 -80 -28 -100' }) + `<path d="M120 500 q30 -16 60 0 q-20 10 -60 0z" fill="#6a5a3a"/>`
           : `<g data-act="bart" tabindex="0" role="button" aria-label="Bartimaeus"><circle class="ring" cx="220" cy="440" r="70" fill="none" stroke="#fff" stroke-width="4"/><rect x="150" y="370" width="140" height="140" fill="transparent"/>${B.kneel({ x: 220, y: 496, s: 1.3, tunic: '#a35b3a', hair: '#5a3418', skin: '#c48654' })}<path d="M160 500 q40 -30 90 -10 v12 h-90z" fill="#6a5a3a"/></g>`),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'bart') { a.fx('sparkle', 260, 440); a.done({ en: 'He could see!', it: 'Ci vedeva!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Bartimaeus', it: 'Tocca Bartimeo' })}</span>`,
      quiz: { q: { en: 'What did Bartimaeus do after he received his sight?', it: 'Che cosa fece Bartimeo dopo aver recuperato la vista?' }, o: [{ en: 'He went back to begging', it: 'Tornò a mendicare' }, { en: 'He followed Jesus along the road', it: 'Seguiva Gesù per la via' }, { en: 'He ran home to Jericho', it: 'Tornò di corsa a Gerico' }], a: 1 } },

    { key: 'many', v: ['h52'],
      t: { en: 'Jesus cares', it: 'Gesù si prende cura' },
      n: { en: 'Jesus went through Galilee teaching, preaching the good news of the kingdom, and healing every disease and illness among the people (Matthew 4:23). The Gospels say these signs were written down so that we may believe that Jesus is the Messiah, the Son of God (John 20:30–31).',
           it: 'Gesù percorreva la Galilea insegnando, predicando il vangelo del regno e guarendo ogni malattia e ogni infermità tra il popolo (Matteo 4:23). I Vangeli dicono che questi segni sono stati scritti perché crediamo che Gesù è il Cristo, il Figlio di Dio (Giovanni 20:30-31).' },
      art: () => B.SKY() + B.HILLS + B.FLOOR + `<g class="bob">${J(480, 486, 1.3, { armR: 'M12 -66 Q26 -80 28 -100', armL: 'M-12 -66 Q-26 -80 -28 -100' })}</g>` +
        P({ x: 220, y: 496, s: 1.2, tunic: '#8a6a4a', hair: '#2a1a0c', beard: 1, over: MAT(0, -80, 70) }) + P({ x: 320, y: 498, s: 1.15, tunic: '#c9774a', veil: '#5b7fa6', robe: 1 }) + P({ x: 390, y: 500, s: .9, tunic: '#efe2b8', hair: '#4a2a14' }) +
        P({ x: 580, y: 498, s: 1.2, tunic: B.PALETTE[1], hair: '#3b2414', beard: 1 }) + P({ x: 680, y: 496, s: 1.2, tunic: '#a35b3a', hair: '#5a3418', beard: 1 }),
      quiz: { memory: 1, q: { en: '“Go,” said Jesus, “your faith has ____ you.”', it: '«Va’, la tua fede ti ha ____».' }, o: [{ en: 'helped', it: 'aiutato' }, { en: 'healed', it: 'salvato' }, { en: 'guided', it: 'guidato' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>Leprosy.</b> In the Bible, “leprosy” covers several serious skin diseases, not only what doctors call leprosy today. People with it had to live apart from others (Leviticus 13:45–46), which is why the ten men stood at a distance.</p>
<p><b>Jairus’s daughter.</b> This is not only a healing: Mark says the girl had died (5:35), and Jesus raised her to life.</p>
<p><b>Talking about healing.</b> Children may ask why God doesn’t always heal people today. The game simply tells what the Gospels report. You may want to talk about it together in your own words.</p>
<p><b>Faith and saving.</b> Where the NIV says “your faith has healed you”, the Nuova Riveduta says “la tua fede ti ha salvato”. The Greek word means both “healed” and “saved”, which is why the memory question has a different answer in each language.</p>`,
    it: `<p><b>La lebbra.</b> Nella Bibbia la «lebbra» comprende diverse malattie gravi della pelle, non solo quella che oggi i medici chiamano lebbra. Chi ne era colpito doveva vivere separato dagli altri (Levitico 13:45-46); per questo i dieci uomini si fermarono a distanza.</p>
<p><b>La figlia di Iairo.</b> Non è solo una guarigione: Marco dice che la ragazza era morta (5:35) e Gesù la riportò in vita.</p>
<p><b>Parlare della guarigione.</b> I bambini potrebbero chiedere perché Dio oggi non guarisce sempre. Il gioco racconta semplicemente ciò che riportano i Vangeli. Potete parlarne insieme con parole vostre.</p>
<p><b>Fede e salvezza.</b> Dove la NIV dice «your faith has healed you» (la tua fede ti ha guarito), la Nuova Riveduta dice «la tua fede ti ha salvato». La parola greca significa sia «guarire» sia «salvare»; per questo la domanda da ricordare ha una risposta diversa in ciascuna lingua.</p>`
  },
  living: {
    title: { en: 'Crutches, Carry-Bags, and Thank-You Cards', it: 'Stampelle, zaini e biglietti di grazie' },
    verse: { en: 'Mark 2:5; Luke 17:15–16', it: 'Marco 2:5; Luca 17:15-16' },
    story: {
      en: 'When Hannah twisted her ankle and had to hop on crutches for a week, she worried recess would be miserable. Instead, three friends teamed up to carry her heavy backpack up the stairs and stayed inside playing board games beside her—just like the four friends who carried their friend to Jesus in Mark 2! Once Hannah could walk again, she remembered the one healed man in Luke 17:15–16 who turned back to thank Jesus. So she drew colourful thank-you cards for her friends, her coach, and God! Loving Jesus means helping friends who are hurting and never forgetting to say thank you.',
      it: 'Quando Anna si slogò una caviglia e dovette usare le stampelle per una settimana, temeva che l’intervallo sarebbe stato tristissimo. Invece tre amici le portarono lo zaino pesante su per le scale e restarono con lei a fare giochi da tavolo, proprio come i quattro amici che portarono il paralitico da Gesù in Marco 2! Appena guarita, Anna ricordò l’unico uomo su dieci in Luca 17:15-16 che tornò a ringraziare Gesù. Così disegnò biglietti colorati per ringraziare Dio e i suoi amici! Seguire Gesù significa aiutare chi fatica e ricordarsi sempre di dire grazie.'
    },
    tryIt: {
      en: 'Help carry a heavy load for someone today, and say a genuine “thank you” to God and someone who helped you.',
      it: 'Aiuta qualcuno a portare un peso o un compito oggi, e di’ un «grazie» sincero a Dio e a chi ti ha aiutato.'
    }
  }
});
}
