/* Crossing the Red Sea — Exodus 12–15 */
{
const B = window.BA, P = B.person;
const STAFF = '<path d="M-24 -116 L-23 2" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>';
const moses = (x, y, s, o = {}) => P({ x, y, s, tunic: '#6a4a3a', hair: '#eeeae2', beard: 2, robe: 1, under: o.reach ? '' : STAFF, ...o,
  over: o.reach ? '<path d="M12 -66 L60 -92" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>' : '' });
const COLORS = ['#5b7fa6', '#a35b3a', '#c9774a', '#6a7a3a', '#d8a73c', '#3f6f8a', '#b98a6a', '#8a5a3a'];
function crowd(x, y, cols, rows, s = .55, gap = 26) {
  let out = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, v = i % 3 === 1;
    out += P({ x: x + c * gap + (r % 2) * gap / 2, y: y + r * 16, s: s * (i % 5 === 4 ? .7 : 1), tunic: COLORS[i % 8], hair: '#2a1a0c', veil: v ? COLORS[(i + 3) % 8] : '', robe: v, beard: v ? 0 : 1 });
  }
  return out;
}
const cloudPillar = (x, y, h = 300) => `<g class="pulse"><path d="M${x - 40} ${y} Q${x - 60} ${y - h / 2} ${x - 30} ${y - h} Q${x} ${y - h - 40} ${x + 30} ${y - h} Q${x + 60} ${y - h / 2} ${x + 40} ${y}Z" fill="#f2f2ee" opacity=".92"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${x + (i % 2 ? 26 : -26)}" cy="${y - 40 - i * h / 5}" r="34" fill="#fff" opacity=".85"/>`).join('')}</g>`;
const firePillar = (x, y, h = 300) => `<circle cx="${x}" cy="${y - h / 2}" r="${h * .7}" fill="url(#holy)" opacity=".6"/><g class="flicker"><path d="M${x - 38} ${y} Q${x - 58} ${y - h / 2} ${x - 22} ${y - h} Q${x} ${y - h - 50} ${x + 22} ${y - h} Q${x + 58} ${y - h / 2} ${x + 38} ${y}Z" fill="#f29a3f"/><path d="M${x - 20} ${y} Q${x - 30} ${y - h / 2} ${x} ${y - h + 20} Q${x + 30} ${y - h / 2} ${x + 20} ${y}Z" fill="#f6d84a"/></g>`;
const chariot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -40 q-30 -20 -60 -6 l-8 -16 q-10 4 -6 14 l-6 30 h14 l4 -20 h40 l6 20 h12z" fill="#7a4a2a"/><ellipse cx="-56" cy="-46" rx="34" ry="14" fill="#8a5a3a"/><path d="M-84 -50 q-10 -10 -4 -24 q8 4 10 16" fill="#8a5a3a"/><path d="M-72 -34 v34 M-44 -34 v34" stroke="#6a3a1a" stroke-width="5"/>
<path d="M-10 -44 h50 v-24 h-50z" fill="#c9a23a" stroke="#8a6a1a" stroke-width="2"/><circle cx="12" cy="-14" r="16" fill="none" stroke="#5a3d22" stroke-width="4"/><path d="M12 -30 v32 M-4 -14 h32 M1 -25 l22 22 M23 -25 l-22 22" stroke="#5a3d22" stroke-width="2"/>
<circle cx="20" cy="-78" r="8" fill="#b57a4c"/><path d="M14 -70 h12 v20 h-12z" fill="#f4f1e6"/><path d="M12 -84 h16 l-2 -6 h-12z" fill="#2f5d9a"/></g>`;
/* The sea seen from the shore, with a dry path opening in the middle (k = 0..3). */
function sea(k, o = {}) {
  const w1 = [0, 50, 110, 170][k], w2 = [0, 12, 26, 40][k], h = [0, 70, 140, 200][k];
  let s = `<rect y="280" width="960" height="260" fill="url(#${o.night ? 'stormsea' : 'sea'})"/>` + B.waves(300, 'rgba(110,170,210,.35)', 'rgba(70,130,180,.3)');
  if (k) s += `<path d="M${480 - w1} 540 L${480 + w1} 540 L${480 + w2} 282 L${480 - w2} 282Z" fill="#d9b77a"/>
    <path d="M${480 - w1} 540 L${480 - w1 - 20} ${540 - h} Q${480 - w1 + 10} ${540 - h - 20} ${480 - w2 - 4} ${282 - h * .25} L${480 - w2} 282Z" fill="#3f86b5" opacity=".95"/>
    <path d="M${480 + w1} 540 L${480 + w1 + 20} ${540 - h} Q${480 + w1 - 10} ${540 - h - 20} ${480 + w2 + 4} ${282 - h * .25} L${480 + w2} 282Z" fill="#3f86b5" opacity=".95"/>
    <path d="M${480 - w1 - 20} ${540 - h} Q${480 - w1 + 10} ${540 - h - 20} ${480 - w2 - 4} ${282 - h * .25} M${480 + w1 + 20} ${540 - h} Q${480 + w1 - 10} ${540 - h - 20} ${480 + w2 + 4} ${282 - h * .25}" stroke="#d6efff" stroke-width="5" fill="none"/>`;
  return s;
}
const FAR = (night) => `<path d="M0 282 Q240 262 480 276 T960 270 V284 H0Z" fill="${night ? '#3a3550' : '#c9a56a'}"/>`;
const GROUPS = [[90, 470], [250, 490], [620, 490], [780, 470]];

B.register({
  id: 'redsea',
  title: { en: 'Crossing the Red Sea', it: 'L’attraversamento del Mar Rosso' },
  ref: { en: 'Exodus 13–15', it: 'Esodo 13-15' },
  book: { en: 'Exodus ', it: 'Esodo ' },
  cover: 4,
  V: {
    x21a: { r: '13:21', en: 'By day the LORD went ahead of them in a pillar of cloud to guide them on their way and by night in a pillar of fire to give them light, so that they could travel by day or night.', it: 'Il Signore andava davanti a loro: di giorno, in una colonna di nuvola per guidarli lungo il cammino; di notte, in una colonna di fuoco per illuminarli, perché potessero camminare giorno e notte.' },
    x14: { r: '14:14', en: 'The LORD will fight for you; you need only to be still.', it: 'Il Signore combatterà per voi e voi ve ne starete tranquilli.' },
    x21: { r: '14:21', en: 'Then Moses stretched out his hand over the sea, and all that night the LORD drove the sea back with a strong east wind and turned it into dry land. The waters were divided,', it: 'Allora Mosè stese la sua mano sul mare e il Signore fece ritirare il mare con un forte vento orientale, durato tutta la notte, e lo ridusse in terra asciutta. Le acque si divisero,' },
    x22: { r: '14:22', en: 'and the Israelites went through the sea on dry ground, with a wall of water on their right and on their left.', it: 'e i figli d’Israele entrarono in mezzo al mare sulla terra asciutta; e le acque formavano come un muro alla loro destra e alla loro sinistra.' },
    x31: { r: '14:31', en: 'And when the Israelites saw the mighty hand of the LORD displayed against the Egyptians, the people feared the LORD and put their trust in him and in Moses his servant.', it: 'Israele vide la grande potenza con cui il Signore aveva agito contro gli Egiziani. Il popolo perciò ebbe timore del Signore, credette nel Signore e nel suo servo Mosè.' }
  },
  scenes: [
    { key: 'leave', task: 1, v: ['x21a'], redrawOnDone: 1,
      t: { en: 'Leaving Egypt', it: 'L’uscita dall’Egitto' },
      n: { en: 'After the ten plagues, Pharaoh finally let the Israelites go (Exodus 12:31). About 600,000 men on foot, plus women and children, left Egypt with their flocks and herds (12:37–38). God led them himself. Tap the button to see how he led them at night.',
           it: 'Dopo le dieci piaghe, il faraone finalmente lasciò partire gli Israeliti (Esodo 12:31). Circa seicentomila uomini a piedi, oltre alle donne e ai bambini, uscirono dall’Egitto con le loro greggi e i loro armenti (12:37-38). Dio stesso li guidava. Tocca il pulsante per vedere come li guidava di notte.' },
      art: (d) => B.SKY(d ? { sky: 'night', far: false, moonX: 160 } : { far: false }) + `<path d="M0 300 Q480 270 960 300 V540 H0Z" fill="${d ? '#4a4560' : 'url(#fl)'}"/>` +
        (d ? firePillar(800, 420, 320) : cloudPillar(800, 420, 320)) + crowd(80, 400, 18, 6, .62, 32) + `<use href="#sheep" x="640" y="500"/><use href="#sheep" x="690" y="512"/><use href="#camel" x="600" y="470"/>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'night') a.done({ en: 'A pillar of fire to give them light!', it: 'Una colonna di fuoco per illuminarli!' }); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="night">${a.T({ en: 'Night falls', it: 'Scende la notte' })}</button>`,
      quiz: { q: { en: 'How did the LORD lead them at night?', it: 'Come li guidava il Signore di notte?' }, o: [{ en: 'With a bright star', it: 'Con una stella luminosa' }, { en: 'With a pillar of fire', it: 'Con una colonna di fuoco' }, { en: 'With lanterns', it: 'Con delle lanterne' }], a: 1 } },

    { key: 'trapped', v: ['x14'],
      t: { en: 'Trapped by the sea', it: 'Chiusi davanti al mare' },
      n: { en: 'Then Pharaoh changed his mind. He chased the Israelites with six hundred of his best chariots (Exodus 14:5–9). The Israelites were camped by the sea. When they saw the Egyptians coming, they were terrified and cried out to the LORD (14:10). Moses answered them:',
           it: 'Poi il faraone cambiò idea. Inseguì gli Israeliti con seicento dei suoi carri migliori (Esodo 14:5-9). Gli Israeliti erano accampati vicino al mare. Quando videro arrivare gli Egiziani ebbero grande paura e gridarono al Signore (14:10). Mosè rispose loro:' },
      art: () => B.SKY({ far: false }) + `<rect x="560" y="280" width="400" height="260" fill="url(#sea)"/>` + `<path class="shim" d="M620 330 h60 M760 360 h80 M680 420 h70 M840 470 h60" stroke="#d6efff" stroke-width="3" stroke-linecap="round" opacity=".6"/>` +
        `<path d="M0 280 H600 Q560 400 640 540 H0Z" fill="url(#fl)"/><ellipse cx="90" cy="300" rx="140" ry="24" fill="#e6d2a8" opacity=".9"/>` +
        `<g class="swim">${chariot(70, 330, .6)}${chariot(160, 340, .6)}${chariot(250, 334, .6)}</g>` + crowd(300, 410, 9, 6, .6, 30) + moses(560, 470, 1.15, { armR: 'M12 -66 Q24 -78 26 -94' }),
      quiz: { q: { en: 'What did Moses tell the frightened people?', it: 'Che cosa disse Mosè al popolo spaventato?' }, o: [{ en: 'Run to the mountains', it: 'Correte sui monti' }, { en: 'The LORD will fight for you', it: 'Il Signore combatterà per voi' }, { en: 'Go back to Egypt', it: 'Tornate in Egitto' }], a: 1 } },

    { key: 'cloud', task: 1, redrawOnDone: 1,
      t: { en: 'The cloud moves', it: 'La nuvola si sposta' },
      n: { en: 'The angel of God, who had been going in front of Israel’s army, moved behind them. The pillar of cloud also moved from the front and stood behind them, between the Egyptians and Israel. All night the cloud brought darkness to one side and light to the other, so neither went near the other (Exodus 14:19–20). Tap the pillar to move it.',
           it: 'L’angelo di Dio, che camminava davanti all’esercito d’Israele, si spostò e andò dietro di loro. Anche la colonna di nuvola si spostò e si fermò dietro di loro, tra gli Egiziani e Israele. Per tutta la notte la nuvola fu oscura da una parte e illuminava dall’altra, così che gli uni non si avvicinarono agli altri (Esodo 14:19-20). Tocca la colonna per spostarla.' },
      art: (d) => `<rect width="480" height="540" fill="#0a0d18"/><rect x="480" width="480" height="540" fill="url(#night)"/>` +
        `<path d="M0 300 H960 V540 H0Z" fill="#2c2a38"/><path d="M480 300 H960 V540 H480Z" fill="${d ? '#6a5a48' : '#3a3648'}"/>` +
        `<g opacity="${d ? .35 : .7}">${chariot(90, 400, .55)}${chariot(200, 410, .55)}${chariot(310, 404, .55)}</g>` + crowd(600, 400, 10, 5, .55, 30) +
        (d ? `${firePillar(530, 480, 380)}`
           : `<g data-act="move" tabindex="0" role="button" aria-label="pillar"><circle class="ring" cx="880" cy="300" r="80" fill="none" stroke="#fff" stroke-width="4"/>${firePillar(880, 480, 360)}</g>`),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'move') a.done({ en: 'Darkness for the Egyptians, light for Israel!', it: 'Buio per gli Egiziani, luce per Israele!' }); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the pillar', it: 'Tocca la colonna' })}</span>`,
      quiz: { q: { en: 'What did the pillar of cloud do that night?', it: 'Che cosa fece la colonna di nuvola quella notte?' }, o: [{ en: 'It flew back to Egypt', it: 'Tornò in Egitto' }, { en: 'It stood between Israel and the Egyptians', it: 'Si fermò tra Israele e gli Egiziani' }, { en: 'It turned into rain', it: 'Diventò pioggia' }], a: 1 } },

    { key: 'wind', task: 1, v: ['x21'],
      t: { en: 'The strong east wind', it: 'Il forte vento orientale' },
      n: { en: 'Moses stretched out his hand over the sea, as God told him (Exodus 14:16). Tap the button to send the wind through the night.',
           it: 'Mosè stese la mano sul mare, come Dio gli aveva detto (Esodo 14:16). Tocca il pulsante per far soffiare il vento durante la notte.' },
      art: (d, a) => { const k = d ? 3 : (a.st.k || 0);
        return B.SKY({ sky: 'night', far: false, moonX: 140 }) + FAR(1) + `<g id="sea">${sea(k, { night: 1 })}</g>` +
          `<g class="shim" stroke="#cfe0ee" stroke-width="3" opacity=".6" stroke-linecap="round"><path d="M960 120 h-120 M940 160 h-180 M980 200 h-140 M900 240 h-160"/></g>` +
          `<path d="M0 470 Q160 440 320 470 V540 H0Z" fill="#6a5a48"/>` + moses(150, 486, 1.3, { reach: 1, armR: 'M12 -66 L60 -92' }); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'wind') return; a.st.k = (a.st.k || 0) + 1; a.$('#sea').innerHTML = sea(a.st.k, { night: 1 });
        a.sfx('wind'); a.fx('splash', 480, 390);
        if (a.st.k >= 3) a.done({ en: 'The waters were divided!', it: 'Le acque si divisero!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="wind">${a.T({ en: 'Blow, east wind!', it: 'Soffia, vento d’oriente!' })}</button><span class="slots">${[0,1,2].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did the LORD use to drive the sea back?', it: 'Che cosa usò il Signore per far ritirare il mare?' }, o: [{ en: 'A strong east wind', it: 'Un forte vento orientale' }, { en: 'A big earthquake', it: 'Un grande terremoto' }, { en: 'A great fire', it: 'Un grande fuoco' }], a: 0 } },

    { key: 'cross', task: 1, v: ['x22'],
      t: { en: 'Through the sea on dry ground', it: 'In mezzo al mare all’asciutto' },
      n: { en: 'Morning came, and the way through the sea was open. Tap each group of people to lead them across.',
           it: 'Arrivò il mattino e la via attraverso il mare era aperta. Tocca ogni gruppo di persone per guidarlo dall’altra parte.' },
      art: (d, a) => { const n = d ? 4 : 0;
        return B.SKY({ sky: 'dawn', far: false, sunX: 480, sunY: 230 }) + FAR() + sea(3) + `<path d="M0 470 Q480 430 960 470 V540 H0Z" fill="#c9a56a"/>` + moses(470, 300, .4) +
          (d ? '' : GROUPS.map(([x, y], i) => `<g class="tap" data-act="grp" data-drag="1" data-drop-x="480" data-drop-y="320" data-drop-r="220" tabindex="0" role="button" aria-label="group" style="--dx:${480 - x - 50}px;--dy:${300 - y}px"><rect x="${x - 20}" y="${y - 70}" width="140" height="90" fill="transparent"/>${crowd(x, y - 20, 4, 2, .62, 28)}</g>`).join('')); },
      act: (el, a) => { if (a.st.done || el.classList.contains('board')) return; el.classList.add('board'); a.st.k = (a.st.k || 0) + 1;
        a.sfx('step'); a.fx('dust', 480, 400);
        if (a.st.k >= 4) a.done({ en: 'Everyone crossed on dry ground!', it: 'Tutti passarono all’asciutto!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap or drag groups across', it: 'Tocca o trascina i gruppi' })}</span><span class="slots">${[0,1,2,3].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What was on their right and on their left as they crossed?', it: 'Che cosa c’era alla loro destra e alla loro sinistra mentre passavano?' }, o: [{ en: 'High mountains', it: 'Alte montagne' }, { en: 'A wall of water', it: 'Un muro d’acqua' }, { en: 'Tall trees', it: 'Alberi alti' }], a: 1 } },

    { key: 'song', v: ['x31'],
      t: { en: 'Safe on the other side', it: 'Salvi sull’altra riva' },
      n: { en: 'The Egyptians followed them into the sea. At daybreak Moses stretched out his hand again, and the sea went back to its place and covered the chariots and horsemen. Not one of them survived (Exodus 14:23–28). Then Moses and the Israelites sang to the LORD, and Miriam took a tambourine and all the women followed her, dancing (15:1, 20).',
           it: 'Gli Egiziani li inseguirono in mezzo al mare. All’alba Mosè stese di nuovo la mano e il mare tornò al suo posto e ricoprì i carri e i cavalieri. Non ne scampò neppure uno (Esodo 14:23-28). Allora Mosè e gli Israeliti cantarono al Signore, e Miriam prese un tamburello e tutte le donne la seguirono danzando (15:1, 20).' },
      art: () => B.SKY({ sky: 'dawn', far: false, sunX: 820, sunY: 140 }) + FAR() + sea(0) + `<path d="M0 420 Q480 380 960 420 V540 H0Z" fill="url(#fl)"/>` + cloudPillar(880, 430, 260) +
        `<g class="bob">${crowd(60, 430, 12, 4, .7, 40)}${P({ x: 640, y: 500, s: 1.2, tunic: '#c9774a', veil: '#2f5d9a', robe: 1, armR: 'M12 -66 Q26 -80 28 -100', over: '<circle cx="30" cy="-106" r="12" fill="#d6b27a" stroke="#8a5a2b" stroke-width="3"/>' })}</g>` + moses(760, 506, 1.25, { armL: 'M-12 -66 Q-26 -80 -28 -100' }),
      quiz: { memory: 1, q: { en: '“The LORD will fight for you; you need only to be ____.”', it: '«Il Signore combatterà per voi e voi ve ne starete ____».' }, o: [{ en: 'strong', it: 'nascosti' }, { en: 'still', it: 'tranquilli' }, { en: 'quick', it: 'lontani' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>Which sea?</b> The Hebrew name is <i>Yam Suph</i>, often translated “Red Sea” and sometimes “Sea of Reeds”. Scholars discuss exactly where the crossing happened. The game simply follows the story.</p>
<p><b>Details kept from the text.</b> The pillar of cloud by day and fire by night (13:21), 600 chariots (14:7), the cloud standing between the two camps (14:19–20), a strong east wind blowing all night (14:21) and walls of water on both sides (14:22).</p>
<p><b>What the game doesn’t show.</b> The Egyptian army drowning (14:27–28) is told in the narration but not shown. The game shows the sea already calm.</p>
<p><b>Verses.</b> The cloud scene (14:19–20) uses narration only, so you can read those verses together in your own Bible.</p>`,
    it: `<p><b>Quale mare?</b> Il nome ebraico è <i>Yam Suf</i>, spesso tradotto «Mar Rosso» e talvolta «Mare dei Giunchi». Gli studiosi discutono dove sia avvenuto esattamente il passaggio. Il gioco segue semplicemente il racconto.</p>
<p><b>Dettagli fedeli al testo.</b> La colonna di nuvola di giorno e di fuoco di notte (13:21), seicento carri (14:7), la nuvola tra i due accampamenti (14:19-20), il forte vento orientale per tutta la notte (14:21) e i muri d’acqua ai due lati (14:22).</p>
<p><b>Cosa il gioco non mostra.</b> L’esercito egiziano travolto dalle acque (14:27-28) è raccontato ma non mostrato. Il gioco mostra il mare già calmo.</p>
<p><b>Versetti.</b> La scena della nuvola (14:19-20) usa solo il racconto, così potete leggere quei versetti insieme nella vostra Bibbia.</p>`
  },
  living: {
    title: { en: 'Nora’s First Piano Recital', it: 'Il primo saggio di pianoforte di Nora' },
    verse: { en: 'Exodus 14:14', it: 'Esodo 14:14' },
    story: {
      en: 'Waiting behind the velvet curtain at her very first recital, Nora felt butterflies doing backflips in her tummy. When she peeked at the shiny grand piano and all those rows of watching parents, she felt trapped like Israel standing in front of a deep sea! Quietly, Nora whispered Exodus 14:14: “The LORD will fight for you; you need only to be still.” She stopped fidgeting, prayed for calm hands, and stepped onto the stage one steady foot at a time. When we are nervous about hard things—a test, a new class, or speaking up—God still goes ahead of us like a guiding light.',
      it: 'Dietro la tenda di velluto prima del suo primo saggio di pianoforte, Nora sentiva le farfalle fare i salti mortali nello stomaco. Guardando il grande pianoforte e tutte quelle file di genitori, si sentì bloccata come Israele davanti al mare profondo! Sottovoce sussurrò Esodo 14:14: «Il Signore combatterà per voi e voi ve ne starete tranquilli». Fermò le mani tremanti, pregò per avere calma e salì sul palco un passo sicuro alla volta. Quando siamo agitati per una verifica, una scuola nuova o una prova difficile, Dio cammina ancora davanti a noi come una luce che guida.'
    },
    tryIt: {
      en: 'Next time nerves flutter before something scary, pause, be still, and whisper a prayer for God’s help.',
      it: 'La prossima volta che hai paura prima di qualcosa di difficile, fermati tranquillo e chiedi aiuto a Dio con una preghiera.'
    }
  }
});
}
