/* Jesus Calms the Storm — Mark 4:35–41 */
{
const B = window.BA, P = B.person;
/* A Galilee fishing boat: about 8 m long, with a single mast and sail. */
function boat(x, y, o = {}) {
  const dis = [[-110, 0], [-60, 1], [-10, 2], [40, 3], [90, 5]];
  return `<g transform="translate(${x} ${y})">
  ${o.sail !== false ? `<path d="M0 -40 V-210" stroke="#5a3d22" stroke-width="6"/><path d="M-4 -200 Q-90 -150 -100 -60 L-4 -60Z" fill="#e6dcc4" stroke="#c9b892" stroke-width="2"/>` : ''}
  ${dis.map(([dx, c]) => P({ x: dx, y: -34, s: .62, tunic: B.PALETTE[c], hair: '#2a1a0c', beard: 1, armL: o.scared ? 'M-12 -66 Q-24 -80 -26 -96' : undefined, armR: o.scared ? 'M12 -66 Q24 -80 26 -96' : undefined })).join('')}
  <path d="M-180 -40 L180 -40 Q170 0 130 10 L-140 10 Q-176 0 -180 -40Z" fill="#7a5230" stroke="#4b3220" stroke-width="3"/><path d="M-170 -20 H168" stroke="#5e3f25" stroke-width="2"/>
  ${o.water ? `<path d="M-160 -12 Q0 ${-12 - o.water * 8} 150 -12 L140 0 H-150Z" fill="#3f6f8f" opacity=".85"/>` : ''}
  <g ${o.wake ? 'data-act="wake" tabindex="0" role="button" aria-label="Jesus"' : ''}>${o.wake ? '<circle class="ring" cx="150" cy="-50" r="50" fill="none" stroke="#fff" stroke-width="4"/><rect x="100" y="-90" width="90" height="80" fill="transparent"/>' : ''}
  ${o.standing ? B.jesus(150, -34, .7, { armR: 'M12 -66 Q26 -80 30 -98', armL: 'M-12 -66 Q-26 -80 -30 -98' }) :
    `<ellipse cx="150" cy="-46" rx="26" ry="8" fill="#b8402e"/><ellipse cx="128" cy="-40" rx="34" ry="9" fill="#ece2cc"/><circle cx="156" cy="-52" r="9" fill="#b98256"/><path d="M148 -58 q8 -8 16 0" fill="#3b2414"/>${o.zz ? '<path d="M166 -70 q6 -4 10 0 M172 -82 q5 -3 8 0" stroke="#fff" stroke-width="1.5" fill="none"/>' : ''}`}</g></g>`;
}
const LAKE = (storm) => B.SKY(storm ? { sky: 'storm', far: false } : { sky: 'dusk', far: false, sunX: 160, sunY: 300 }) +
  `<path d="M0 300 Q200 270 420 296 T960 286 V320 H0Z" fill="${storm ? '#2a3540' : '#6a5a6a'}"/><rect y="310" width="960" height="230" fill="url(#${storm ? 'stormsea' : 'sea'})"/>`;

B.register({
  id: 'storm',
  title: { en: 'Jesus Calms the Storm', it: 'Gesù calma la tempesta' },
  ref: { en: 'Mark 4:35–41', it: 'Marco 4:35-41' },
  book: { en: 'Mark ', it: 'Marco ' },
  cover: 3,
  V: {
    s38: { r: '4:38', en: 'Jesus was in the stern, sleeping on a cushion. The disciples woke him and said to him, ‘Teacher, don’t you care if we drown?’', it: 'Egli stava dormendo sul guanciale a poppa. Essi lo svegliarono e gli dissero: «Maestro, non t’importa che noi moriamo?»' },
    s39: { r: '4:39', en: 'He got up, rebuked the wind and said to the waves, ‘Quiet! Be still!’ Then the wind died down and it was completely calm.', it: 'Egli, svegliatosi, sgridò il vento e disse al mare: «Taci, càlmati!» Il vento cessò e si fece gran bonaccia.' },
    s41: { r: '4:41', en: 'They were terrified and asked each other, ‘Who is this? Even the wind and the waves obey him!’', it: 'Ed essi furono presi da gran timore e si dicevano gli uni gli altri: «Chi è dunque costui, al quale persino il vento e il mare ubbidiscono?»' }
  },
  scenes: [
    { key: 'evening', task: 1, redrawOnDone: 1,
      t: { en: 'To the other side', it: 'All’altra riva' },
      n: { en: 'Jesus had been teaching a large crowd from a boat by the Lake of Galilee all day. When evening came, he said to his disciples, “Let us go over to the other side.” Leaving the crowd behind, they took him along in the boat, and other boats were with him (Mark 4:1, 35–36). Tap the boat to set sail.',
           it: 'Gesù aveva insegnato tutto il giorno a una grande folla da una barca sul lago di Galilea. Venuta la sera, disse ai suoi discepoli: «Passiamo all’altra riva». Lasciata la folla, lo presero con sé nella barca, e c’erano altre barche con lui (Marco 4:1, 35-36). Tocca la barca per salpare.' },
      art: (d) => LAKE(0) + `<path d="M0 420 Q150 380 300 420 V540 H0Z" fill="#c9a56a"/>` + (d ? '' : B.crowd(20, 430, 8, 4, .55, 30)) +
        `<g data-act="sail" tabindex="0" role="button" aria-label="boat" style="transition:transform 2s ease;transform:translateX(${d ? 260 : 0}px)"><g class="float">${boat(420, 440, { zz: 0 })}</g>${d ? '' : '<circle class="ring" cx="420" cy="400" r="90" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="240" y="230" width="360" height="230" fill="transparent"/></g>` +
        `<g opacity=".7"><g data-egg="boat" style="cursor:pointer" transform="translate(760 360) scale(.4)">${boat(0, 0)}</g><g data-egg="boat" style="cursor:pointer" transform="translate(860 380) scale(.35)">${boat(0, 0)}</g></g>` + B.waves(470, 'rgba(110,170,210,.4)', 'rgba(70,130,180,.35)'),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'sail') { a.sfx('splash'); a.fx('splash', 420, 440); a.done({ en: 'Off across the lake!', it: 'Si parte attraverso il lago!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the boat', it: 'Tocca la barca' })}</span>`,
      quiz: { q: { en: 'When did Jesus and the disciples set off across the lake?', it: 'Quando partirono Gesù e i discepoli per attraversare il lago?' }, o: [{ en: 'In the evening', it: 'Di sera' }, { en: 'At sunrise', it: 'All’alba' }, { en: 'At midday', it: 'A mezzogiorno' }], a: 0 } },

    { key: 'squall', ...B.steps({ act: 'bail', n: 4, sfx: 'splash', btn: { en: 'Bail out the water', it: 'Butta fuori l’acqua' }, done: { en: 'The water keeps coming in!', it: 'L’acqua continua a entrare!' },
        update: (a, k) => { a.$('#b').innerHTML = boat(480, 430, { water: 3 + (k % 2), scared: 1, zz: 1 }); a.fx('splash', 480, 410); if (k % 2 === 1) { a.sfx('thunder'); a.fx('flash'); a.fx('shake'); } } }),
      t: { en: 'A furious squall', it: 'Una gran bufera' },
      n: { en: 'A furious squall came up, and the waves broke over the boat, so that it was nearly swamped (Mark 4:37). The disciples were fishermen, but even they were afraid. Tap the button to bail out the water!',
           it: 'Si sollevò una gran bufera di vento che gettava le onde nella barca, tanto che questa già si riempiva (Marco 4:37). I discepoli erano pescatori, ma anche loro ebbero paura. Tocca il pulsante per buttare fuori l’acqua!' },
      art: () => LAKE(1) + B.rain(90) + `<g class="rock" id="b">${boat(480, 430, { water: 3, scared: 1, zz: 1 })}</g>` + B.waves(420, '#2f5a73', '#244a60'),
      quiz: { q: { en: 'What was happening to the boat?', it: 'Che cosa stava succedendo alla barca?' }, o: [{ en: 'It was stuck on the sand', it: 'Era incagliata nella sabbia' }, { en: 'The waves were breaking over it', it: 'Le onde entravano nella barca' }, { en: 'Its sail was on fire', it: 'La vela aveva preso fuoco' }], a: 1 } },

    { key: 'asleep', task: 1, v: ['s38'],
      t: { en: 'Jesus was asleep', it: 'Gesù dormiva' },
      n: { en: 'And where was Jesus during the storm? Read the verse, then tap Jesus to wake him, as the disciples did.',
           it: 'E dov’era Gesù durante la tempesta? Leggi il versetto, poi tocca Gesù per svegliarlo, come fecero i discepoli.' },
      art: (d) => LAKE(1) + B.rain(90) + `<g class="rock">${boat(480, 430, { water: 3, scared: 1, wake: !d, zz: !d, standing: d })}</g>` + B.waves(420, '#2f5a73', '#244a60'),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'wake') { a.done({ en: '“Teacher, don’t you care if we drown?”', it: '«Maestro, non t’importa che noi moriamo?»' }); a.redraw(); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Jesus', it: 'Tocca Gesù' })}</span>`,
      quiz: { q: { en: 'Where was Jesus sleeping?', it: 'Dove dormiva Gesù?' }, o: [{ en: 'On a cushion in the stern', it: 'Sul guanciale a poppa' }, { en: 'In a house on the shore', it: 'In una casa sulla riva' }, { en: 'Under a tree', it: 'Sotto un albero' }], a: 0 } },

    { key: 'calm', task: 1, v: ['s39'], redrawOnDone: 1,
      t: { en: '“Quiet! Be still!”', it: '«Taci, càlmati!»' },
      n: { en: 'Jesus stood up in the boat. Tap Jesus to hear what he said to the wind and the waves.',
           it: 'Gesù si alzò nella barca. Tocca Gesù per sentire che cosa disse al vento e al mare.' },
      art: (d) => d ? B.SKY({ sky: 'dawn', far: false, sunX: 800, sunY: 260 }) + `<rect y="310" width="960" height="230" fill="url(#sea)"/><g class="float">${boat(480, 430, { standing: 1 })}</g>` + `<path class="shim" d="M120 470 h60 M300 500 h80 M700 480 h70" stroke="#d6efff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`
        : LAKE(1) + B.rain(90) + `<g class="rock">${boat(480, 430, { water: 3, scared: 1, standing: 1 })}</g><g data-act="calm" tabindex="0" role="button" aria-label="Jesus"><circle class="ring" cx="630" cy="350" r="60" fill="none" stroke="#fff" stroke-width="4"/><rect x="570" y="280" width="120" height="120" fill="transparent"/></g>` + B.waves(420, '#2f5a73', '#244a60'),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'calm') { a.sfx('win'); a.fx('sparkle', 630, 340); a.done({ en: 'It was completely calm!', it: 'Si fece gran bonaccia!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Jesus', it: 'Tocca Gesù' })}</span>`,
      quiz: { q: { en: 'What happened when Jesus spoke to the wind and the waves?', it: 'Che cosa accadde quando Gesù parlò al vento e al mare?' }, o: [{ en: 'The storm got worse', it: 'La tempesta peggiorò' }, { en: 'It began to snow', it: 'Cominciò a nevicare' }, { en: 'The wind died down and it was completely calm', it: 'Il vento cessò e si fece gran bonaccia' }], a: 2 } },

    { key: 'who', v: ['s41'],
      t: { en: '“Who is this?”', it: '«Chi è dunque costui?»' },
      n: { en: 'Jesus asked his disciples why they were so afraid, and whether they still had no faith (Mark 4:40). The disciples had just seen something only God can do.',
           it: 'Gesù chiese ai discepoli perché avessero tanta paura e se non avessero ancora fede (Marco 4:40). I discepoli avevano appena visto qualcosa che solo Dio può fare.' },
      art: () => B.SKY({ far: false }) + `<rect y="310" width="960" height="230" fill="url(#sea)"/><path d="M640 540 Q720 330 960 310 V540Z" fill="#c9a56a"/>` + `<g class="float">${boat(380, 430)}</g>`,
      quiz: { memory: 1, q: { en: '“Who is this? Even the wind and the waves ____ him!”', it: '«Chi è dunque costui, al quale persino il vento e il mare ____?»' }, o: [{ en: 'fear', it: 'temono' }, { en: 'obey', it: 'ubbidiscono' }, { en: 'follow', it: 'seguono' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>The boat.</b> Fishing boats on the Lake of Galilee in Jesus’ time were about 8 metres long, with oars and a sail. A boat of this kind from the first century was found near the lake in 1986. The game draws a boat of that size, not a large ship.</p>
<p><b>The other Gospels.</b> The same event is in Matthew 8:23–27 and Luke 8:22–25, with small differences in the wording. The game follows Mark.</p>
<p><b>How Jesus is shown.</b> Jesus is drawn as a first-century Jewish man with no halo. The Bible doesn’t describe what he looked like.</p>`,
    it: `<p><b>La barca.</b> Le barche da pesca sul lago di Galilea al tempo di Gesù erano lunghe circa 8 metri, con remi e una vela. Una barca di questo tipo del primo secolo è stata ritrovata vicino al lago nel 1986. Il gioco disegna una barca di quelle dimensioni, non una grande nave.</p>
<p><b>Gli altri Vangeli.</b> Lo stesso episodio si trova in Matteo 8:23-27 e Luca 8:22-25, con piccole differenze. Il gioco segue Marco.</p>
<p><b>Come è mostrato Gesù.</b> Gesù è disegnato come un uomo ebreo del primo secolo, senza aureola. La Bibbia non descrive il suo aspetto.</p>`
  },
  living: {
    title: { en: 'Thunder Above the Backyard Tent', it: 'Tuoni sopra la tenda in giardino' },
    verse: { en: 'Mark 4:39, 41', it: 'Marco 4:39, 41' },
    story: {
      en: 'BOOM! A sudden midnight thunderstorm rattled the backyard tent, and little Toby’s flashlight wobbled as fat raindrops drummed on the canvas roof. His big sister Sofia pulled the quilt snug around his shoulders and reminded him of Mark 4:39—Jesus stood up in a tossing fishing boat and told the wind and waves, “Quiet! Be still!” Together they prayed, “Jesus, even the storm obeys you—please give us peace right here in our tent,” and before long Toby fell fast asleep. Whenever worries boom loud inside us, Jesus is still in the boat with us!',
      it: 'BUM! Un temporale notturno scoppiò all’improvviso sopra la tenda montata in giardino, e la torcia del piccolo Tobia tremava mentre la pioggia batteva forte sul telo. Sua sorella maggiore Sofia gli rimboccò la coperta e gli ricordò Marco 4:39: Gesù si alzò nella barca scossa dalle onde e disse al vento e al mare: «Taci, càlmati!» Insieme pregarono: «Gesù, persino il vento e il mare ti ubbidiscono: dona pace ai nostri cuori», e presto Tobia si addormentò sereno. Anche quando la paura fa rumore, Gesù è con noi nella barca!'
    },
    tryIt: {
      en: 'When you feel scared at night or worried about tomorrow, pray to Jesus—the One whom wind and waves obey.',
      it: 'Quando hai paura di notte o sei preoccupato per domani, prega Gesù: colui al quale persino il vento e il mare ubbidiscono.'
    }
  }
});
}
