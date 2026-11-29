/* Creation — Genesis 1:1 – 2:3 */
{
const B = window.BA;

/* The world as it is built up day by day. God himself is never drawn: only light. */
function W(o) {
  let s = '';
  if (!o.light) {
    return `<rect width="960" height="540" fill="#05070d"/><path d="M0 330 Q240 312 480 330 T960 330 V540 H0Z" fill="#0b1622"/>
      <ellipse class="pulse" cx="480" cy="318" rx="320" ry="22" fill="#9fb4d8" opacity=".09"/>`;
  }
  if (o.split) s += `<rect width="480" height="540" fill="url(#night)"/><rect x="480" width="480" height="540" fill="url(#sky)"/>`;
  else if (o.sky) s += `<rect width="960" height="540" fill="url(#${o.dusk ? 'dusk' : 'sky'})"/>`;
  else s += `<rect width="960" height="540" fill="#fff4cf"/><circle cx="480" cy="130" r="340" fill="url(#holy)"/>`;
  if (o.stars) s += [[60, 60], [140, 130], [230, 50], [320, 110], [400, 40], [90, 220], [280, 200], [420, 170], [180, 280]].map(([x, y], i) => `<g data-egg="star" style="cursor:pointer"><circle class="twinkle" style="animation-delay:${(i * 0.4).toFixed(2)}s" cx="${o.split ? x : x * 2}" cy="${y}" r="2.6" fill="#fff" opacity="${o.split ? .9 : 0}"/><circle cx="${o.split ? x : x * 2}" cy="${y}" r="14" fill="transparent"/></g>`).join('');
  if (o.moon) s += o.split ? `<circle cx="240" cy="120" r="34" fill="#f4f1de"/><circle cx="254" cy="110" r="30" fill="#18284f"/>` : `<circle cx="160" cy="90" r="22" fill="#fff" opacity=".55"/>`;
  if (o.sun) s += `<circle class="pulse" cx="${o.split ? 760 : 820}" cy="${o.dusk ? 300 : 100}" r="66" fill="#ffe08a" opacity=".3"/><circle cx="${o.split ? 760 : 820}" cy="${o.dusk ? 300 : 100}" r="44" fill="#ffd86a"/>`;
  if (o.sky && !o.split) s += `<g class="cloud"><ellipse cx="300" cy="120" rx="70" ry="18" fill="#fff" opacity=".8"/><ellipse cx="340" cy="106" rx="36" ry="16" fill="#fff" opacity=".8"/></g>`;
  if (o.birds) s += [[260, 170], [300, 150], [340, 180], [620, 120], [660, 140], [700, 110]].map(([x, y], i) => `<path class="bob" style="animation-delay:${i * .3}s" d="M${x - 14} ${y} q7 -9 14 0 q7 -9 14 0" stroke="${i % 2 ? '#3a3a44' : '#7a4a2a'}" stroke-width="3" fill="none"/>`).join('') + `<use href="#dove" transform="translate(480 210) scale(1.2)"/>`;
  s += `<rect y="${o.sky ? 330 : 300}" width="960" height="240" fill="url(#sea)"/>` + B.waves(o.sky ? 340 : 310, 'rgba(110,170,210,.6)', 'rgba(70,130,180,.5)');
  if (o.great) s += `<g class="swim" data-egg="fish" style="cursor:pointer"><path d="M60 450 Q140 400 260 430 L310 400 Q300 440 312 470 L262 450 Q150 490 60 450Z" fill="#3e6273"/><circle cx="92" cy="446" r="4" fill="#fff"/></g>`;
  if (o.fish) s += [[120, 390, '#f29a3f'], [200, 410, '#f6d84a'], [300, 380, '#e5534b'], [380, 420, '#4ab0a8'], [460, 395, '#f29a3f'], [240, 480, '#e5534b']].map(([x, y, c], i) =>
    `<g class="swim" data-egg="fish" style="cursor:pointer;animation-delay:${i * .4}s"><ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="${c}"/><path d="M${x + 14} ${y} l12 -8 v16z" fill="${c}"/><circle cx="${x - 8}" cy="${y - 2}" r="2" fill="#222"/></g>`).join('');
  if (o.land) {
    s += `<path d="M330 540 Q350 360 520 336 Q720 300 960 318 V540Z" fill="${o.plants ? '#8fae4c' : '#b58a55'}"/><path d="M420 540 Q460 420 600 400 Q780 380 960 400 V540Z" fill="${o.plants ? '#7d9c3e' : '#a57a48'}"/>`;
  }
  if (o.plants) {
    s += [[560, 340, 1], [650, 326, 1.2], [760, 318, 1], [880, 322, 1.3], [940, 330, .9]].map(([x, y, k]) =>
      `<g data-egg="palm" style="cursor:pointer"><path d="M${x} ${y} v-${50 * k}" stroke="#6b4423" stroke-width="${8 * k}"/><circle cx="${x}" cy="${y - 62 * k}" r="${30 * k}" fill="#5f8f3a"/><circle cx="${x - 14 * k}" cy="${y - 70 * k}" r="${18 * k}" fill="#78a84a"/>${k > 1 ? `<circle cx="${x + 10}" cy="${y - 60 * k}" r="4" fill="#d9483b"/><circle cx="${x - 12}" cy="${y - 50 * k}" r="4" fill="#d9483b"/>` : ''}</g>`).join('');
    s += [[480, 470], [560, 450], [700, 460], [820, 480], [900, 455]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${['#f6d84a', '#e5534b', '#fff', '#f29a3f', '#e5534b'][i]}"/><path d="M${x} ${y + 4} v12" stroke="#4d7426" stroke-width="2"/>`).join('');
  }
  if (o.cattle) s += `<use href="#sheep" x="600" y="440"/><use href="#sheep" x="650" y="452"/><use href="#sheep" x="700" y="444"/><use href="#camel" x="880" y="452"/>`;
  if (o.wild) s += `<use href="#lion" x="520" y="500"/><use href="#lion" transform="translate(800 506) scale(-1 1)"/><path d="M740 500 q10 -6 20 0" stroke="#4d7426" stroke-width="3" fill="none"/><ellipse cx="760" cy="512" rx="10" ry="4" fill="#3e6b2a"/>`;
  if (o.people) s += `<g class="fadein">${B.person({ x: 610, y: 420, s: .9, tunic: '#c98b5b', skin: '#c98b5b', hair: '#3b2414' })}${B.person({ x: 660, y: 422, s: .86, tunic: '#b87a4a', skin: '#b87a4a', hair: '#5a3418', veil: '' })}
    <ellipse cx="635" cy="398" rx="76" ry="42" fill="#5f8f3a"/><ellipse cx="598" cy="382" rx="40" ry="26" fill="#78a84a"/><ellipse cx="674" cy="384" rx="38" ry="26" fill="#6a9a40"/></g>`;
  if (o.glow) s += `<circle class="pulse" cx="480" cy="160" r="260" fill="url(#holy)" opacity=".7"/>`;
  return s;
}

/* Each scene starts from the world so far and adds one thing per tap. */
const DAY1 = { light: 1 };
const DAY3 = { light: 1, sky: 1, land: 1, plants: 1 };
const DAY4 = { ...DAY3, sun: 1, moon: 1, stars: 1 };
const DAY5 = { ...DAY4, fish: 1, great: 1, birds: 1 };
const DAY6 = { ...DAY5, cattle: 1, wild: 1, people: 1 };
function stage(base, steps, k) { return Object.assign({}, base, ...steps.slice(0, k).map((x) => x.add)); }
function buildScene(o) {
  return {
    task: 1, redrawOnDone: 0,
    art: (d, a) => { const k = d ? o.steps.length : (a.st.k || 0); return `<g id="w">${W(stage(o.base, o.steps, k))}</g>`; },
    act: (el, a) => { if (a.st.done || el.dataset.act !== 'make') return; a.st.k = (a.st.k || 0) + 1; const step = o.steps[a.st.k - 1];
      a.$('#w').innerHTML = W(stage(o.base, o.steps, a.st.k)); a.sfx('sparkle'); a.fx('sparkle', 480, 240);
      if (a.st.k >= o.steps.length) a.done(step.msg); else { a.toast(a.T(step.msg), 1); a.renderTask(); } },
    taskHTML: (a) => { if (a.st.done) return ''; const step = o.steps[a.st.k || 0]; return `<button class="big" data-act="make">${a.T(step.btn)}</button><span class="slots">${o.steps.map((_, i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`; }
  };
}

B.register({
  id: 'creation',
  title: { en: 'In the Beginning', it: 'Nel principio' },
  ref: { en: 'Genesis 1–2', it: 'Genesi 1-2' },
  book: { en: 'Genesis ', it: 'Genesi ' },
  cover: 4,
  V: {
    c1: { r: '1:1', en: 'In the beginning God created the heavens and the earth.', it: 'Nel principio Dio creò i cieli e la terra.' },
    c3: { r: '1:3', en: 'And God said, ‘Let there be light,’ and there was light.', it: 'Dio disse: «Sia luce!» E luce fu.' },
    c27: { r: '1:27', en: 'So God created mankind in his own image, in the image of God he created them; male and female he created them.', it: 'Dio creò l’uomo a sua immagine; lo creò a immagine di Dio; li creò maschio e femmina.' },
    c31: { r: '1:31', en: 'God saw all that he had made, and it was very good. And there was evening, and there was morning – the sixth day.', it: 'Dio vide tutto quello che aveva fatto, ed ecco, era molto buono. Fu sera, poi fu mattina: sesto giorno.' },
    r2: { r: '2:2', en: 'By the seventh day God had finished the work he had been doing; so on the seventh day he rested from all his work.', it: 'Il settimo giorno Dio compì l’opera che aveva fatta, e si riposò il settimo giorno da tutta l’opera che aveva fatta.' },
    r3: { r: '2:3', en: 'Then God blessed the seventh day and made it holy, because on it he rested from all the work of creating that he had done.', it: 'Dio benedisse il settimo giorno e lo santificò, perché in esso Dio si riposò da tutta l’opera che aveva creata e fatta.' }
  },
  scenes: [
    { key: 'light', task: 1, v: ['c1', 'c3'], redrawOnDone: 1,
      t: { en: 'Day 1: Let there be light', it: 'Giorno 1: Sia luce' },
      n: { en: 'In the beginning the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters (Genesis 1:2). Then God spoke. Tap the button to read what he said.',
           it: 'Nel principio la terra era informe e vuota, le tenebre coprivano la faccia dell’abisso e lo Spirito di Dio aleggiava sulla superficie delle acque (Genesi 1:2). Poi Dio parlò. Tocca il pulsante per leggere che cosa disse.' },
      nDone: { en: 'God saw that the light was good. He called the light “day” and the darkness “night”. And there was evening, and there was morning: the first day (1:4–5). Notice: there was light before the sun was made!',
               it: 'Dio vide che la luce era buona. Chiamò la luce «giorno» e le tenebre «notte». Fu sera, poi fu mattina: primo giorno (1:4-5). Nota bene: c’era luce prima che fosse creato il sole!' },
      art: (d) => W(d ? DAY1 : {}),
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'make') a.done({ en: '“Let there be light!”', it: '«Sia luce!»' }); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="make">${a.T({ en: '“Let there be light”', it: '«Sia luce»' })}</button>`,
      quiz: { q: { en: 'What did God create on the first day?', it: 'Che cosa creò Dio il primo giorno?' }, o: [{ en: 'Light', it: 'La luce' }, { en: 'The sun', it: 'Il sole' }, { en: 'The animals', it: 'Gli animali' }], a: 0,
        hint: { en: 'Look closely: the sun comes later, on day 4. Read verse 3 again!', it: 'Guarda bene: il sole arriva dopo, il giorno 4. Rileggi il versetto 3!' } } },

    { key: 'land', ...buildScene({ base: DAY1, steps: [
        { add: { sky: 1 }, btn: { en: 'Day 2: the sky', it: 'Giorno 2: il cielo' }, msg: { en: 'Day 2: God made the sky to separate the waters (1:6–8).', it: 'Giorno 2: Dio fece il firmamento per separare le acque (1:6-8).' } },
        { add: { land: 1 }, btn: { en: 'Day 3: dry land', it: 'Giorno 3: la terra' }, msg: { en: 'Day 3: the water gathered in one place and dry ground appeared (1:9–10).', it: 'Giorno 3: le acque si raccolsero in un solo luogo e apparve l’asciutto (1:9-10).' } },
        { add: { plants: 1 }, btn: { en: 'Day 3: plants', it: 'Giorno 3: le piante' }, msg: { en: 'Day 3: plants and fruit trees, each with its own seed (1:11–13)!', it: 'Giorno 3: erba e alberi da frutto, ognuno con il suo seme (1:11-13)!' } }] }),
      t: { en: 'Days 2 and 3: Sky, sea and land', it: 'Giorni 2 e 3: Cielo, mare e terra' },
      n: { en: 'On the second day God made the sky. On the third day he gathered the waters into seas, made dry land appear, and filled the land with plants and trees (Genesis 1:6–13). Tap the button to see each one.',
           it: 'Il secondo giorno Dio fece il firmamento. Il terzo giorno raccolse le acque nei mari, fece apparire l’asciutto e riempì la terra di erba e di alberi (Genesi 1:6-13). Tocca il pulsante per vedere ogni cosa.' },
      quiz: { q: { en: 'On which day did God make plants and trees?', it: 'In quale giorno Dio fece le piante e gli alberi?' }, o: [{ en: 'The first day', it: 'Il primo giorno' }, { en: 'The third day', it: 'Il terzo giorno' }, { en: 'The sixth day', it: 'Il sesto giorno' }], a: 1 } },

    { key: 'lights', ...buildScene({ base: { ...DAY3, split: 1 }, steps: [
        { add: { sun: 1 }, btn: { en: 'The greater light', it: 'La luce maggiore' }, msg: { en: 'The greater light, to govern the day.', it: 'La luce maggiore, per presiedere al giorno.' } },
        { add: { moon: 1 }, btn: { en: 'The lesser light', it: 'La luce minore' }, msg: { en: 'The lesser light, to govern the night.', it: 'La luce minore, per presiedere alla notte.' } },
        { add: { stars: 1 }, btn: { en: 'The stars', it: 'Le stelle' }, msg: { en: 'He also made the stars (1:16)!', it: 'Fece anche le stelle (1:16)!' } }] }),
      t: { en: 'Day 4: Sun, moon and stars', it: 'Giorno 4: Sole, luna e stelle' },
      n: { en: 'On the fourth day God made lights in the sky to mark days, seasons and years: the greater light to govern the day, the lesser light to govern the night, and the stars (Genesis 1:14–19). Tap the button to place them.',
           it: 'Il quarto giorno Dio fece delle luci nel cielo per segnare i giorni, le stagioni e gli anni: la luce maggiore per il giorno, la luce minore per la notte, e le stelle (Genesi 1:14-19). Tocca il pulsante per metterle al loro posto.' },
      quiz: { q: { en: 'What did God make on the fourth day?', it: 'Che cosa fece Dio il quarto giorno?' }, o: [{ en: 'Fish and birds', it: 'Pesci e uccelli' }, { en: 'The sun, moon and stars', it: 'Il sole, la luna e le stelle' }, { en: 'People', it: 'Le persone' }], a: 1 } },

    { key: 'sea', ...buildScene({ base: DAY4, steps: [
        { add: { fish: 1 }, btn: { en: 'Fill the seas', it: 'Riempi i mari' }, msg: { en: 'Every living thing that swims!', it: 'Ogni essere vivente che nuota!' } },
        { add: { great: 1 }, btn: { en: 'Great sea creatures', it: 'I grandi animali marini' }, msg: { en: 'The great creatures of the sea (1:21)!', it: 'I grandi animali acquatici (1:21)!' } },
        { add: { birds: 1 }, btn: { en: 'Birds in the sky', it: 'Uccelli nel cielo' }, msg: { en: 'Birds flying above the earth (1:20)!', it: 'Uccelli che volano sopra la terra (1:20)!' } }] }),
      t: { en: 'Day 5: Fish and birds', it: 'Giorno 5: Pesci e uccelli' },
      n: { en: 'On the fifth day God filled the waters with living creatures and the sky with birds. He blessed them and told them to increase in number (Genesis 1:20–23). Tap the button to fill the sea and sky.',
           it: 'Il quinto giorno Dio riempì le acque di esseri viventi e il cielo di uccelli. Li benedisse e disse loro di moltiplicarsi (Genesi 1:20-23). Tocca il pulsante per riempire il mare e il cielo.' },
      quiz: { q: { en: 'What did God create on the fifth day?', it: 'Che cosa creò Dio il quinto giorno?' }, o: [{ en: 'Sea creatures and birds', it: 'Gli animali del mare e gli uccelli' }, { en: 'Trees and flowers', it: 'Alberi e fiori' }, { en: 'Lions and sheep', it: 'Leoni e pecore' }], a: 0 } },

    { key: 'people', ...buildScene({ base: DAY5, steps: [
        { add: { cattle: 1 }, btn: { en: 'Livestock', it: 'Il bestiame' }, msg: { en: 'Livestock, each according to its kind (1:24–25).', it: 'Il bestiame, ciascuno secondo la sua specie (1:24-25).' } },
        { add: { wild: 1 }, btn: { en: 'Wild animals', it: 'Gli animali selvatici' }, msg: { en: 'Wild animals and creatures that move along the ground!', it: 'Gli animali selvatici e quelli che strisciano sulla terra!' } },
        { add: { people: 1 }, btn: { en: 'People', it: 'Le persone' }, msg: { en: 'Man and woman, made in God’s image!', it: 'L’uomo e la donna, fatti a immagine di Dio!' } }] }),
      v: ['c27', 'c31'],
      t: { en: 'Day 6: Animals and people', it: 'Giorno 6: Animali e persone' },
      n: { en: 'On the sixth day God made the animals that live on land. Then he made people, male and female, in his own image, and gave them the job of caring for the earth (Genesis 1:24–28). Tap the button to finish the sixth day.',
           it: 'Il sesto giorno Dio fece gli animali che vivono sulla terra. Poi fece le persone, maschio e femmina, a sua immagine, e affidò loro il compito di prendersi cura della terra (Genesi 1:24-28). Tocca il pulsante per completare il sesto giorno.' },
      quiz: { q: { en: 'In whose image did God create people?', it: 'A immagine di chi Dio creò le persone?' }, o: [{ en: 'The angels’ image', it: 'Degli angeli' }, { en: 'The animals’ image', it: 'Degli animali' }, { en: 'His own image', it: 'Sua' }], a: 2 } },

    { key: 'rest', v: ['r2', 'r3'],
      t: { en: 'Day 7: God rested', it: 'Giorno 7: Dio si riposò' },
      n: { en: 'The heavens and the earth were finished, in all their vast array (Genesis 2:1). God looked at everything he had made, and it was very good.',
           it: 'Così furono compiuti i cieli e la terra e tutto il loro esercito (Genesi 2:1). Dio guardò tutto ciò che aveva fatto, ed era molto buono.' },
      art: () => W({ ...DAY6, dusk: 1, glow: 1 }),
      quiz: { memory: 1, q: { en: '“In the beginning God created the ____ and the earth.”', it: '«Nel principio Dio creò i ____ e la terra».' }, o: [{ en: 'animals', it: 'mari' }, { en: 'heavens', it: 'cieli' }, { en: 'mountains', it: 'monti' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>How God is shown.</b> The game never draws God as a person. His work is shown through light, and his words through the text itself.</p>
<p><b>Light before the sun.</b> Genesis 1 describes light on day 1 and the sun, moon and stars on day 4. The game keeps this order, and the first question points it out.</p>
<p><b>Adam and Eve.</b> Genesis 2:25 says the man and woman were naked and felt no shame. The game shows them from a distance, behind plants, rather than giving them clothes the text doesn’t mention yet.</p>
<p><b>How to read the days.</b> Christians understand the days of Genesis 1 in different ways. The game simply follows the order of the text and doesn’t take a side.</p>
<p><b>Verses.</b> Some scenes (days 2–5) use the narration only, with references, so you can read those verses together in your own Bible.</p>`,
    it: `<p><b>Come è mostrato Dio.</b> Il gioco non disegna mai Dio come una persona. La sua opera è mostrata attraverso la luce e le sue parole attraverso il testo stesso.</p>
<p><b>La luce prima del sole.</b> Genesi 1 descrive la luce il primo giorno e il sole, la luna e le stelle il quarto. Il gioco mantiene questo ordine e la prima domanda lo fa notare.</p>
<p><b>Adamo ed Eva.</b> Genesi 2:25 dice che l’uomo e la donna erano nudi e non ne provavano vergogna. Il gioco li mostra da lontano, dietro le piante, invece di dar loro vestiti di cui il testo non parla ancora.</p>
<p><b>Come leggere i giorni.</b> I cristiani intendono i giorni di Genesi 1 in modi diversi. Il gioco segue semplicemente l’ordine del testo senza prendere posizione.</p>
<p><b>Versetti.</b> Alcune scene (giorni 2-5) usano solo il racconto, con i riferimenti, così potete leggere quei versetti insieme nella vostra Bibbia.</p>`
  },
  living: {
    title: { en: 'Maya’s Muddy Boots & the Sunday Picnic', it: 'Gli stivali infangati di Maia e il picnic della domenica' },
    verse: { en: 'Genesis 1:31; 2:3', it: 'Genesi 1:31; 2:3' },
    story: {
      en: 'All week long Maya rushed from spelling quizzes to soccer practice until her boots were caked in mud and her brain felt dizzy. On Sunday morning, instead of hurrying again, Dad packed sandwiches and spread a blanket under a big oak tree. Watching shiny mallard ducks splash across the pond, Maya remembered Genesis 1:31 and 2:3—God made every feather, leaf, and cloud “very good,” and even rested to delight in what he made! Smiling, Maya picked up two stray juice wrappers by the bench and thanked God for a colourful world worth enjoying and caring for.',
      it: 'Per tutta la settimana Maia aveva corso tra verifiche di scuola e allenamenti di calcio, finché i suoi stivali furono pieni di fango e la testa le girava. Domenica mattina, invece di correre ancora, papà preparò dei panini e stese una coperta sotto una grande quercia. Guardando le anatre tuffarsi nello stagno, Maia ricordò Genesi 1:31 e 2:3: Dio creò ogni piuma, foglia e nuvola «molto buono», e persino si riposò per godersi ciò che aveva fatto! Sorridente, raccolse due carte cadute vicino alla panchina e ringraziò Dio per un mondo meraviglioso da custodire e ammirare.'
    },
    tryIt: {
      en: 'Spot three “very good” things God made today, thank him out loud, and take care of one little corner of his world.',
      it: 'Trova tre cose «molto buone» create da Dio oggi, ringrazialo ad alta voce e prenditi cura di un piccolo angolo del suo mondo.'
    }
  }
});
}
