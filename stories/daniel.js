/* Daniel in the Lions' Den — Daniel 6 */
{
const B = window.BA, P = B.person;
const king = (x, y, s, o = {}) => P({ x, y, s, tunic: '#8f2d2d', hair: '#1e1408', beard: 2, robe: 1,
  over: '<path d="M-12 -97 L-12 -116 L-6 -110 L0 -118 L6 -110 L12 -116 L12 -97Z" fill="#e0b23c"/><path d="M-18 -6 Q-22 -58 -12 -72 L-8 -72 Q-14 -40 -12 -6Z" fill="#c9a23a" opacity=".6"/>' + (o.over || ''), armR: o.armR, armL: o.armL });
const daniel = (x, y, s, o = {}) => P({ x, y, s, tunic: '#2f5f7a', hair: '#e9e4da', beard: 2, robe: 1, skin: '#c48654', ...o });
const official = (x, y, c, s = 1, o = {}) => P({ x, y, s, tunic: c, hair: '#2a1a0c', beard: 1, robe: 1, over: '<path d="M-13 -96 Q0 -112 13 -96Z" fill="#5a3d22"/>', ...o });
const SCROLL = '<rect x="22" y="-112" width="10" height="44" rx="4" fill="#efe2b8" stroke="#a8874a" stroke-width="2"/>';

const PALACE = `<rect width="960" height="540" fill="#ead6ad"/><rect width="960" height="70" fill="#8a5a2b"/><rect y="70" width="960" height="14" fill="#b8792b"/>
<path d="M330 84 h300 v240 q-150 40 -300 0z" fill="#2f5d7a" opacity=".85"/>
${[90, 250, 710, 870].map((x) => `<rect x="${x - 17}" y="110" width="34" height="360" fill="#d9c08f"/><rect x="${x - 30}" y="84" width="60" height="30" rx="6" fill="#b8792b"/><path d="M${x - 30} 99 q-12 -14 0 -15 M${x + 30} 99 q12 -14 0 -15" stroke="#8a5a2b" stroke-width="4" fill="none"/><rect x="${x - 26}" y="456" width="52" height="16" fill="#b8a073"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${x - 10 + i * 4} 120 V456" stroke="#c9ae7a" stroke-width="1.5"/>`).join('')}`).join('')}
<rect y="470" width="960" height="70" fill="#b88a5a"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 80} 470 l-30 70" stroke="#a5784a" stroke-width="2"/>`).join('')}
<path d="M440 470 v-110 h80 v110 M430 360 h100 v-14 h-100z" fill="#8a5a2b"/>`;

function den(o) {
  const lions = [[390, 492, 1], [470, 508, 0], [665, 500, 0], [700, 455, 1]];
  return `<rect y="290" width="960" height="250" fill="#7a5c3e"/><path d="M0 290 Q480 270 960 290 V300 H0Z" fill="#94734f"/>
  <path d="M330 300 Q300 510 420 515 L660 515 Q770 505 740 300Z" fill="#3a2a1e"/><path d="M350 512 H730" stroke="#2a1d12" stroke-width="8"/>
  ${o.light ? `<circle class="pulse" cx="560" cy="430" r="150" fill="url(#holy)"/>` : ''}
  ${lions.map(([x, y, f]) => `<use href="#lion" transform="translate(${x} ${y}) scale(${f ? -.95 : .95} .95)"/>`).join('')}
  ${daniel(560, 505, .95, o.arms ? { armR: 'M12 -66 Q26 -80 28 -100', armL: 'M-12 -66 Q-26 -80 -28 -100' } : {})}
  ${o.dark ? `<path d="M330 300 Q300 510 420 515 L660 515 Q770 505 740 300Z" fill="#0d0906" opacity=".92"/>` : ''}
  ${o.stone ? `<ellipse cx="540" cy="296" rx="76" ry="20" fill="#8a8378" stroke="#5f584e" stroke-width="3"/><path d="M540 280 v24" stroke="#7a2a20" stroke-width="2"/><circle cx="540" cy="292" r="8" fill="#b3372b"/>` : `<ellipse cx="690" cy="286" rx="70" ry="18" fill="#8a8378" stroke="#5f584e" stroke-width="3"/>`}`;
}
const TIMES = [
  { sky: '#f6c48a', sun: [640, 290], name: { en: 'Morning', it: 'Mattina' } },
  { sky: '#8fc6e8', sun: [710, 150], name: { en: 'Midday', it: 'Mezzogiorno' } },
  { sky: '#e49a74', sun: [790, 290], name: { en: 'Evening', it: 'Sera' } }
];

B.register({
  id: 'daniel',
  title: { en: 'Daniel in the Lions’ Den', it: 'Daniele nella fossa dei leoni' },
  ref: { en: 'Daniel 6', it: 'Daniele 6' },
  book: { en: 'Daniel ', it: 'Daniele ' },
  V: {
    d10: { r: '6:10', en: 'Now when Daniel learned that the decree had been published, he went home to his upstairs room where the windows opened towards Jerusalem. Three times a day he got down on his knees and prayed, giving thanks to his God, just as he had done before.', it: 'Quando Daniele seppe che il decreto era firmato, andò a casa sua e, tenendo le finestre della sua camera superiore aperte verso Gerusalemme, tre volte al giorno si metteva in ginocchio, pregava e ringraziava il suo Dio come era solito fare anche prima.' },
    d16: { r: '6:16', en: 'So the king gave the order, and they brought Daniel and threw him into the lions’ den. The king said to Daniel, ‘May your God, whom you serve continually, rescue you!’', it: 'Allora il re ordinò che Daniele fosse preso e gettato nella fossa dei leoni. E il re parlò a Daniele e gli disse: «Il tuo Dio, che tu servi con perseveranza, sarà lui a liberarti».' },
    d22: { r: '6:22', en: 'My God sent his angel, and he shut the mouths of the lions. They have not hurt me, because I was found innocent in his sight. Nor have I ever done any wrong before you, Your Majesty.', it: 'Il mio Dio ha mandato il suo angelo che ha chiuso la bocca dei leoni; essi non mi hanno fatto nessun male, perché sono stato trovato innocente davanti a lui, e anche davanti a te, o re, non ho fatto niente di male».' },
    d26: { r: '6:26b', en: '…For he is the living God and he endures for ever; his kingdom will not be destroyed, his dominion will never end.', it: '…perché è il Dio vivente che dura in eterno…' }
  },
  scenes: [
    { key: 'court',
      t: { en: 'Daniel serves the king', it: 'Daniele al servizio del re' },
      n: { en: 'King Darius appointed 120 satraps to rule his kingdom, with three administrators over them, and Daniel was one of the three (Daniel 6:1–2). Daniel did his work so well that the king planned to put him in charge of the whole kingdom (6:3). The other leaders were jealous. They looked for something wrong, but they found nothing, because Daniel was trustworthy and honest (6:4).',
           it: 'Il re Dario stabilì centoventi satrapi per governare il regno, con tre capi sopra di loro, e Daniele era uno dei tre (Daniele 6:1-2). Daniele lavorava così bene che il re pensava di metterlo a capo di tutto il regno (6:3). Gli altri capi erano gelosi. Cercarono qualcosa di sbagliato, ma non trovarono nulla, perché Daniele era fedele e onesto (6:4).' },
      art: () => PALACE + king(480, 470, 1.35) + daniel(340, 476, 1.3) + `<g class="bob">${official(650, 478, '#6a5a3a', 1.2)}${official(720, 482, '#4a6a5a', 1.2, { flip: 1 })}</g>`,
      quiz: { q: { en: 'What was the name of the king?', it: 'Come si chiamava il re?' }, o: [{ en: 'Pharaoh', it: 'Faraone' }, { en: 'Nebuchadnezzar', it: 'Nabucodonosor' }, { en: 'Darius', it: 'Dario' }], a: 2 } },

    { key: 'law',
      t: { en: 'The king’s new law', it: 'La nuova legge del re' },
      n: { en: 'The jealous leaders went to the king with a plan. They asked him to make a law: for 30 days, anyone who prayed to any god or human except the king would be thrown into the lions’ den (6:6–7). King Darius signed it, and under the law of the Medes and Persians it could not be changed (6:8–9).',
           it: 'I capi gelosi andarono dal re con un piano. Gli chiesero di fare una legge: per trenta giorni, chiunque avesse pregato un dio o un uomo all’infuori del re sarebbe stato gettato nella fossa dei leoni (6:6-7). Il re Dario la firmò e, secondo la legge dei Medi e dei Persiani, non poteva più essere cambiata (6:8-9).' },
      art: () => PALACE + king(480, 470, 1.35, { armR: 'M12 -66 Q24 -76 26 -92', over: SCROLL }) + official(330, 480, '#6a5a3a', 1.2, { armR: 'M12 -66 Q26 -66 34 -70' }) + official(250, 484, '#4a6a5a', 1.2) + official(660, 482, '#7a4a3a', 1.2, { flip: 1 }),
      quiz: { q: { en: 'How long was the new law going to last?', it: 'Quanto doveva durare la nuova legge?' }, o: [{ en: '30 days', it: '30 giorni' }, { en: '7 days', it: '7 giorni' }, { en: 'Forever', it: 'Per sempre' }], a: 0 } },

    { key: 'pray', task: 1, v: ['d10'],
      t: { en: 'Daniel keeps praying', it: 'Daniele continua a pregare' },
      n: { en: 'Daniel knew about the new law. But he kept praying to God, just as he always had. Tap Daniel to pray in the morning, at midday and in the evening.',
           it: 'Daniele conosceva la nuova legge. Ma continuò a pregare Dio, come aveva sempre fatto. Tocca Daniele per pregare la mattina, a mezzogiorno e la sera.' },
      nDone: { en: 'Then the jealous men went as a group and found Daniel praying and asking God for help (6:11).', it: 'Allora quegli uomini accorsero insieme e trovarono Daniele che pregava e supplicava il suo Dio (6:11).' },
      art: (d, a) => { a.data.n = d ? 3 : 0; const t = TIMES[d ? 2 : 0];
        return `<rect width="960" height="540" fill="#e8d2a6"/><rect y="440" width="960" height="100" fill="#b88a5a"/><path d="M0 440 H960" stroke="#9a6f45" stroke-width="4"/>
          <rect x="590" y="110" width="250" height="230" fill="#8a5a2b"/><rect id="winSky" x="604" y="124" width="222" height="202" fill="${t.sky}" style="transition:fill 1s"/>
          <circle id="winSun" cx="${t.sun[0]}" cy="${t.sun[1]}" r="22" fill="#ffe08a" style="transition:cx 1s,cy 1s"/>
          <path d="M604 290 Q680 250 740 280 T826 270 V326 H604Z" fill="#b9915d"/><path d="M604 306 Q700 290 826 300 V326 H604Z" fill="#a37b4b"/>
          <path d="M604 124 L560 110 V350 L604 326Z" fill="#a8743d"/><path d="M826 124 L870 110 V350 L826 326Z" fill="#a8743d"/>
          <rect x="120" y="360" width="110" height="80" fill="#8a5a2b"/><rect x="140" y="330" width="16" height="30" fill="#c99b62"/><path class="flicker" d="M148 330 q-6 -10 0 -18 q6 8 0 18" fill="#f6b84a"/>
          <g data-act="pray" tabindex="0" role="button" aria-label="Daniel"><rect x="340" y="240" width="200" height="210" fill="transparent"/>${d ? '' : '<circle class="ring" cx="440" cy="360" r="90" fill="none" stroke="#fff" stroke-width="4"/>'}
          <circle id="halo" cx="450" cy="340" r="110" fill="url(#holy)" opacity="${d ? .8 : 0}" style="transition:opacity .6s"/>${B.kneel({ x: 450, y: 440, s: 2, tunic: '#2f5f7a', skin: '#c48654' })}</g>`; },
      act: (el, a) => { if (a.st.done) return; el.querySelector('.ring')?.remove(); a.data.n++; a.sfx('sparkle'); a.fx('sparkle', 450, 340);
        const h = a.$('#halo'); h.setAttribute('opacity', '.85'); setTimeout(() => { if (a.still() && !a.st.done) h.setAttribute('opacity', '0'); }, 1200);
        if (a.data.n >= 3) a.done({ en: 'Three times a day, just as he had done before!', it: 'Tre volte al giorno, come faceva anche prima!' });
        else { const t = TIMES[a.data.n]; a.$('#winSky').setAttribute('fill', t.sky); a.$('#winSun').setAttribute('cx', t.sun[0]); a.$('#winSun').setAttribute('cy', t.sun[1]); a.renderTask(); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T(TIMES[Math.min(a.data.n, 2)].name)}</span><span class="slots">${[0,1,2].map((i) => `<i class="${i < a.data.n ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'How many times a day did Daniel pray?', it: 'Quante volte al giorno pregava Daniele?' }, o: [{ en: 'Once', it: 'Una volta' }, { en: 'Three times', it: 'Tre volte' }, { en: 'Seven times', it: 'Sette volte' }], a: 1 } },

    { key: 'den', v: ['d16'],
      t: { en: 'Into the lions’ den', it: 'Nella fossa dei leoni' },
      n: { en: 'The men told the king, and the king was very upset. He tried until sunset to find a way to save Daniel (6:13–14), but the law could not be changed. A stone was placed over the mouth of the den, and the king sealed it with his own ring (6:17). That night the king could not eat or sleep (6:18).',
           it: 'Quegli uomini lo riferirono al re, che ne fu molto addolorato. Fino al tramonto cercò un modo per salvare Daniele (6:13-14), ma la legge non poteva essere cambiata. Una pietra fu posta sull’apertura della fossa e il re la sigillò con il suo anello (6:17). Quella notte il re non riuscì né a mangiare né a dormire (6:18).' },
      art: () => B.SKY({ sky: 'night', far: false }) + den({ stone: 1 }) + king(250, 296, 1.05, { armL: 'M-12 -66 Q-4 -62 2 -76', armR: 'M12 -66 Q4 -62 -2 -76' }),
      quiz: { q: { en: 'What was placed over the mouth of the den?', it: 'Che cosa fu posto sull’apertura della fossa?' }, o: [{ en: 'A wooden gate', it: 'Un cancello di legno' }, { en: 'A stone, sealed with the king’s ring', it: 'Una pietra, sigillata con l’anello del re' }, { en: 'A fishing net', it: 'Una rete da pesca' }], a: 1 } },

    { key: 'dawn', task: 1, v: [], vDone: ['d22'], redrawOnDone: 1,
      t: { en: 'The angel shut the lions’ mouths', it: 'L’angelo chiuse la bocca dei leoni' },
      n: { en: 'At the first light of dawn, the king got up and hurried to the lions’ den. He called out to Daniel in a voice full of worry (6:19–20). Tap the king to call to Daniel!',
           it: 'Allo spuntare dell’alba, il re si alzò e corse alla fossa dei leoni. Chiamò Daniele con voce piena di angoscia (6:19-20). Tocca il re per chiamare Daniele!' },
      nDone: { en: 'The king was overjoyed. Daniel was lifted out of the den, and no wound was found on him, because he had trusted in his God (6:23).', it: 'Il re fu pieno di gioia. Daniele fu tirato fuori dalla fossa e non gli fu trovata nessuna ferita, perché aveva avuto fiducia nel suo Dio (6:23).' },
      art: (d) => B.SKY({ sky: 'dawn', far: false, sunX: 120, sunY: 250 }) + den({ stone: !d, dark: !d, light: d, arms: d }) +
        `<g data-act="call" tabindex="0" role="button" aria-label="king">${d ? '' : '<circle class="ring" cx="260" cy="240" r="70" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="200" y="160" width="120" height="150" fill="transparent"/>${king(260, 296, 1.05, d ? { armR: 'M12 -66 Q26 -80 28 -100', armL: 'M-12 -66 Q-26 -80 -28 -100' } : { armR: 'M12 -66 Q24 -70 18 -84' })}</g>`,
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'call') return; a.sfx('crumble'); a.fx('dust', 540, 296); a.done({ en: 'The king called, “Daniel!” And Daniel answered…', it: 'Il re chiamò: «Daniele!» E Daniele rispose…' }); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the king', it: 'Tocca il re' })}</span>`,
      quiz: { q: { en: 'Who shut the lions’ mouths?', it: 'Chi chiuse la bocca dei leoni?' }, o: [{ en: 'Daniel', it: 'Daniele' }, { en: 'God’s angel', it: 'L’angelo di Dio' }, { en: 'The king', it: 'Il re' }], a: 1 } },

    { key: 'decree', v: ['d26'],
      t: { en: 'The living God', it: 'Il Dio vivente' },
      n: { en: 'King Darius wrote to all the peoples of his kingdom. Everyone must fear and respect the God of Daniel, because he is the living God, who rescues and saves (6:25–27). And Daniel did well during the reign of Darius (6:28).',
           it: 'Il re Dario scrisse a tutti i popoli del suo regno: tutti dovevano temere e rispettare il Dio di Daniele, perché egli è il Dio vivente, che libera e salva (6:25-27). E Daniele prosperò durante il regno di Dario (6:28).' },
      art: () => B.SKY({ sky: 'dawn', sunX: 820, sunY: 110 }) + `<rect x="100" y="250" width="760" height="40" fill="#b8792b"/>${[150, 290, 430, 530, 670, 810].map((x) => `<rect x="${x - 14}" y="290" width="28" height="150" fill="#d9c08f"/>`).join('')}<path d="M60 440 h840 v20 h-840z M30 460 h900 v20 h-900z M0 480 h960 v60 h-960z" fill="#d6b27a"/>` +
        king(480, 478, 1.35, { armR: 'M12 -66 Q26 -86 30 -104', over: '<rect x="26" y="-124" width="10" height="44" rx="4" fill="#efe2b8" stroke="#a8874a" stroke-width="2"/>' }) + `<g class="bob">${daniel(360, 482, 1.3, { armR: 'M12 -66 Q26 -80 28 -100' })}</g>` +
        P({ x: 640, y: 520, s: 1.1, tunic: '#c9774a', beard: 1 }) + P({ x: 720, y: 524, s: 1.05, tunic: '#4f8a6a', veil: '#d1a54a', robe: 1 }) + P({ x: 200, y: 522, s: 1.05, tunic: '#3d6fa0', beard: 1 }) + P({ x: 130, y: 526, s: .9, tunic: '#d8a73c', hair: '#5a3418' }),
      quiz: { memory: 1, q: { en: '“My God sent his ____, and he shut the mouths of the lions.”', it: '«Il mio Dio ha mandato il suo ____ che ha chiuso la bocca dei leoni».' }, o: [{ en: 'soldier', it: 'soldato' }, { en: 'angel', it: 'angelo' }, { en: 'king', it: 're' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>The angel.</b> Daniel 6:22 says God sent his angel, but doesn’t describe what the angel looked like. The game shows only a bright light in the den, rather than inventing a figure.</p>
<p><b>Daniel’s age.</b> Daniel was taken to Babylon as a young man (Daniel 1). By the time of Darius he had served for many decades, so he is drawn as an old man. His exact age isn’t given.</p>
<p><b>What the game doesn’t show.</b> Daniel 6:24 says the men who accused Daniel were then thrown into the den, together with their wives and children, and the lions overpowered them. The game leaves this verse out; you may want to read and talk about it with older children.</p>
<p><b>“Darius the Mede”.</b> Historians still discuss which ruler this name refers to. The game simply follows the text.</p>`,
    it: `<p><b>L’angelo.</b> Daniele 6:22 dice che Dio mandò il suo angelo, ma non descrive il suo aspetto. Il gioco mostra solo una luce intensa nella fossa, senza inventare una figura.</p>
<p><b>L’età di Daniele.</b> Daniele fu portato a Babilonia da giovane (Daniele 1). Al tempo di Dario aveva servito per molti decenni, perciò è disegnato anziano. La sua età esatta non è indicata.</p>
<p><b>Cosa il gioco non mostra.</b> Daniele 6:24 dice che gli uomini che avevano accusato Daniele furono poi gettati nella fossa, insieme alle mogli e ai figli, e i leoni li sopraffecero. Il gioco omette questo versetto; potete leggerlo e parlarne con i bambini più grandi.</p>
<p><b>«Dario il Medo».</b> Gli storici discutono ancora a quale sovrano si riferisca questo nome. Il gioco segue semplicemente il testo.</p>`
  },
  living: {
    title: { en: 'Open-Window Prayer at Camp', it: 'La preghiera prima della pizza al campo' },
    verse: { en: 'Daniel 6:10', it: 'Daniele 6:10' },
    story: {
      en: 'At summer camp, hot cheese pizza landed on the picnic table and everyone reached for a slice right away. Ben paused—would his cabinmates giggle if he closed his eyes to pray? Then he remembered Daniel in 6:10: even after a new law forbade praying, Daniel went home, opened his windows, knelt down, and thanked God three times a day just as before! Ben folded his hands anyway and quietly thanked God for their food and friends. When he opened his eyes, two other boys smiled and said, “Hey, wait for us next time—we want to pray too!”',
      it: 'Al campo estivo, una teglia di pizza fumante arrivò sul tavolo di legno e tutti allungarono subito la mano. Beniamino si fermò: i suoi compagni avrebbero riso se avesse chiuso gli occhi per pregare? Poi ricordò Daniele 6:10: anche dopo la nuova legge che vietava di pregare, Daniele aprì le finestre, si mise in ginocchio e ringraziò Dio tre volte al giorno come sempre! Beniamino giunse le mani e ringraziò Dio con semplicità. Quando riaprì gli occhi, altri due ragazzi sorrisero dicendo: «Ehi, la prossima volta aspettaci, vogliamo pregare anche noi!»'
    },
    tryIt: {
      en: 'Thank God before a meal or at bedtime today without hiding your faith—even if others around you don’t.',
      it: 'Ringrazia Dio prima di un pasto o prima di dormire senza nascondere la tua fede, anche se gli altri intorno non lo fanno.'
    }
  }
});
}
