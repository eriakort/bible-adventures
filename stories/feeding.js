/* Feeding the Five Thousand — John 6:1–14; Mark 6:30–44 */
{
const B = window.BA, P = B.person;
const MK = { en: 'Mark ', it: 'Marco ' };
const hill = (o = { far: false }) => B.SKY(o) + `<path d="M0 260 Q300 200 560 250 T960 240 V540 H0Z" fill="#a8b860"/><path d="M0 330 Q480 290 960 330 V540 H0Z" fill="#8fae4c"/><path d="M0 300 Q120 280 260 300 L260 320 H0Z" fill="#3f86b5" opacity=".8"/>`;
const HILL = hill();
const LOAF = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="10" fill="#d9a55e" stroke="#9a6a2a" stroke-width="2"/><path d="M${x - 8} ${y - 4} q8 -4 16 0" stroke="#9a6a2a" stroke-width="1.5" fill="none"/>`;
const FISH = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="7" fill="#9aa7ad" stroke="#5f6a70" stroke-width="2"/><path d="M${x + 13} ${y} l10 -7 v14z" fill="#9aa7ad" stroke="#5f6a70" stroke-width="2"/><circle cx="${x - 8}" cy="${y - 1}" r="1.6" fill="#222"/>`;
const BASKET = (x, y, full) => `<path d="M${x - 24} ${y - 26} h48 l-6 26 h-36z" fill="#b8884f" stroke="#7a5230" stroke-width="2"/><path d="M${x - 22} ${y - 16} h44 M${x - 20} ${y - 6} h40" stroke="#7a5230" stroke-width="1.5"/>${full ? `<ellipse cx="${x}" cy="${y - 28}" rx="20" ry="7" fill="#d9a55e"/>` : ''}`;
const GROUPS = [[80, 420], [300, 440], [560, 430], [760, 450]];
const group = (x, y, sitting) => sitting ? Array.from({ length: 10 }, (_, i) => B.kneel({ x: x + (i % 5) * 34, y: y + Math.floor(i / 5) * 30, s: .55, tunic: B.PALETTE[i % 8], hair: '#2a1a0c', skin: '#c48654', beard: i % 3 === 0 })).join('')
  : B.crowd(x, y - 20, 5, 2, .55, 32);
const JESUS = (x, y, s = 1.2, o) => B.jesus(x, y, s, o);

B.register({
  id: 'feeding',
  title: { en: 'Feeding the Five Thousand', it: 'La moltiplicazione dei pani' },
  ref: { en: 'John 6; Mark 6', it: 'Giovanni 6; Marco 6' },
  book: { en: 'John ', it: 'Giovanni ' },
  cover: 2,
  V: {
    k34: { b: MK, r: '6:34a', en: 'When Jesus landed and saw a large crowd, he had compassion on them, because they were like sheep without a shepherd…', it: 'Com’egli fu sbarcato, vide una gran folla e ne ebbe compassione, perché erano come pecore che non hanno pastore…' },
    f9: { r: '6:9', en: '‘Here is a boy with five small barley loaves and two small fish, but how far will they go among so many?’', it: '«C’è qui un ragazzo che ha cinque pani d’orzo e due pesci; ma che cosa sono per così tanta gente?»' },
    f11: { r: '6:11', en: 'Jesus then took the loaves, gave thanks, and distributed to those who were seated as much as they wanted. He did the same with the fish.', it: 'Gesù quindi prese i pani e, dopo aver reso grazie, li distribuì alla gente seduta; lo stesso fece dei pesci, quanti ne vollero.' },
    f13: { r: '6:13', en: 'So they gathered them and filled twelve baskets with the pieces of the five barley loaves left over by those who had eaten.', it: 'Essi quindi li raccolsero, e riempirono dodici ceste con i pezzi dei cinque pani d’orzo che erano avanzati a quelli che avevano mangiato.' }
  },
  scenes: [
    { key: 'crowd', v: ['k34'],
      t: { en: 'Like sheep without a shepherd', it: 'Come pecore senza pastore' },
      n: { en: 'Jesus and his disciples went by boat to a quiet place to rest. But the crowds saw them leaving and ran ahead on foot, and got there first (Mark 6:31–33). So Jesus began teaching them many things (6:34).',
           it: 'Gesù e i suoi discepoli andarono in barca in un luogo appartato per riposarsi. Ma la folla li vide partire, corse a piedi e arrivò prima di loro (Marco 6:31-33). Così Gesù si mise a insegnare loro molte cose (6:34).' },
      art: () => HILL + `<g data-egg="boat" style="cursor:pointer" transform="translate(150 300) scale(.35)"><path d="M-180 -40 L180 -40 Q170 0 130 10 L-140 10 Q-176 0 -180 -40Z" fill="#7a5230"/></g>` + B.crowd(320, 360, 16, 7, .55, 34) + JESUS(200, 440, 1.25, { armR: 'M12 -66 Q26 -76 30 -90' }),
      quiz: { q: { en: 'Why did Jesus have compassion on the crowd?', it: 'Perché Gesù ebbe compassione della folla?' }, o: [{ en: 'They were like sheep without a shepherd', it: 'Erano come pecore senza pastore' }, { en: 'They were lost in the desert', it: 'Si erano persi nel deserto' }, { en: 'It was raining', it: 'Pioveva' }], a: 0 } },

    { key: 'philip',
      t: { en: 'Where can we buy bread?', it: 'Dove compreremo il pane?' },
      n: { en: 'It was getting late. Jesus asked Philip where they could buy bread for all these people. He already knew what he was going to do; he asked to test Philip. Philip answered that even more than half a year’s wages wouldn’t buy enough for each person to have a bite (John 6:5–7).',
           it: 'Si faceva tardi. Gesù chiese a Filippo dove avrebbero potuto comprare pane per tutta quella gente. Sapeva già che cosa avrebbe fatto; lo chiese per metterlo alla prova. Filippo rispose che neppure duecento denari di pane sarebbero bastati perché ognuno ne avesse un pezzetto (Giovanni 6:5-7).' },
      art: () => hill({ sky: 'dusk', far: false, sunX: 840, sunY: 230 }) + B.crowd(500, 360, 12, 6, .55, 34) +
        JESUS(220, 470, 1.3, { armR: 'M12 -66 Q26 -66 34 -60' }) + P({ x: 330, y: 476, s: 1.2, tunic: '#5b7fa6', hair: '#3b2414', beard: 1, armL: 'M-12 -66 Q-24 -78 -26 -90', armR: 'M12 -66 Q24 -78 26 -90' }),
      quiz: { q: { en: 'Which disciple did Jesus ask where to buy bread?', it: 'A quale discepolo chiese Gesù dove comprare il pane?' }, o: [{ en: 'Peter', it: 'Pietro' }, { en: 'Philip', it: 'Filippo' }, { en: 'Judas', it: 'Giuda' }], a: 1 } },

    { key: 'boy', ...B.steps({ act: 'food', n: 7, sfx: 'sparkle', label: { en: 'Count the food: tap each loaf and fish', it: 'Conta il cibo: tocca ogni pane e pesce' }, guard: (el) => !el.dataset.c,
        update: (a, k, el) => { el.dataset.c = 1; el.setAttribute('opacity', '.45'); }, done: { en: 'Five loaves and two fish. That’s all!', it: 'Cinque pani e due pesci. Tutto qui!' } }),
      v: ['f9'],
      t: { en: 'A boy’s lunch', it: 'La merenda di un ragazzo' },
      n: { en: 'Andrew, Simon Peter’s brother, found a boy in the crowd who had some food (John 6:8). Read what Andrew said, then tap each loaf and fish to count them.',
           it: 'Andrea, fratello di Simon Pietro, trovò tra la folla un ragazzo che aveva un po’ di cibo (Giovanni 6:8). Leggi che cosa disse Andrea, poi tocca ogni pane e pesce per contarli.' },
      art: (d, a) => HILL + P({ x: 260, y: 470, s: 1.25, tunic: '#a35b3a', hair: '#2a1a0c', beard: 1, armR: 'M12 -66 Q26 -66 34 -62' }) + P({ x: 360, y: 476, s: .95, tunic: '#d8a73c', hair: '#3b2414' }) +
        `<path d="M410 470 h200 l-20 40 h-160z" fill="#b8884f" stroke="#7a5230" stroke-width="3"/>` +
        [0, 1, 2, 3, 4].map((i) => `<g data-act="food" tabindex="0" role="button" aria-label="loaf"${d ? ' opacity=".45"' : ''}>${LOAF(440 + i * 36, 455)}<rect x="${422 + i * 36}" y="438" width="36" height="34" fill="transparent"/></g>`).join('') +
        [0, 1].map((i) => `<g data-act="food" tabindex="0" role="button" aria-label="fish"${d ? ' opacity=".45"' : ''}>${FISH(470 + i * 70, 425)}<rect x="${450 + i * 70}" y="410" width="60" height="30" fill="transparent"/></g>`).join('') + JESUS(760, 470, 1.25),
      quiz: { q: { en: 'What food did the boy have?', it: 'Che cibo aveva il ragazzo?' }, o: [{ en: 'Seven loaves and three fish', it: 'Sette pani e tre pesci' }, { en: 'Five barley loaves and two small fish', it: 'Cinque pani d’orzo e due pesci' }, { en: 'Some figs and honey', it: 'Fichi e miele' }], a: 1 } },

    { key: 'sit', ...B.steps({ act: 'sit', n: 4, sfx: 'step', label: { en: 'Tap each group to sit down', it: 'Tocca ogni gruppo per farlo sedere' }, guard: (el) => !el.dataset.s,
        update: (a, k, el) => { el.dataset.s = 1; const [x, y] = GROUPS[+el.dataset.i]; el.innerHTML = group(x, y, 1); }, done: { en: 'Everyone is sitting on the green grass!', it: 'Tutti sono seduti sull’erba verde!' } }),
      t: { en: 'Sit down on the green grass', it: 'Sedetevi sull’erba verde' },
      n: { en: 'Jesus told the disciples to have all the people sit down in groups on the green grass. They sat in groups of hundreds and fifties (Mark 6:39–40). There were about five thousand men there (John 6:10), as well as women and children (Matthew 14:21).',
           it: 'Gesù disse ai discepoli di far sedere tutti a gruppi sull’erba verde. Si sedettero a gruppi di cento e di cinquanta (Marco 6:39-40). C’erano circa cinquemila uomini (Giovanni 6:10), oltre alle donne e ai bambini (Matteo 14:21).' },
      art: (d) => HILL + GROUPS.map(([x, y], i) => `<g data-act="sit" data-i="${i}" tabindex="0" role="button" aria-label="group"${d ? ' data-s="1"' : ''}><rect x="${x - 20}" y="${y - 80}" width="200" height="120" fill="transparent"/>${group(x, y, d)}</g>`).join('') + JESUS(480, 360, .9),
      quiz: { q: { en: 'About how many men were there?', it: 'Circa quanti uomini c’erano?' }, o: [{ en: 'Five hundred', it: 'Cinquecento' }, { en: 'Five thousand', it: 'Cinquemila' }, { en: 'Fifty thousand', it: 'Cinquantamila' }], a: 1 } },

    { key: 'thanks', ...B.steps({ act: 'share', n: 4, sfx: 'sparkle', btn: { en: 'Share the food', it: 'Distribuisci il cibo' }, done: { en: 'Everyone ate as much as they wanted!', it: 'Tutti mangiarono quanto ne vollero!' },
        update: (a, k) => { a.$('#bk' + (k - 1)).style.opacity = 1; const [gx, gy] = GROUPS[k - 1]; a.fx('sparkle', gx + 70, gy + 20); } }),
      v: ['f11'],
      t: { en: 'Jesus gave thanks', it: 'Gesù rese grazie' },
      n: { en: 'Jesus looked up to heaven, gave thanks and broke the loaves. Then he gave them to the disciples to share with the people (Mark 6:41). Tap the button to share the food with each group.',
           it: 'Gesù alzò gli occhi al cielo, rese grazie e spezzò i pani. Poi li diede ai discepoli perché li distribuissero alla gente (Marco 6:41). Tocca il pulsante per distribuire il cibo a ogni gruppo.' },
      art: (d) => HILL + GROUPS.map(([x, y], i) => group(x, y, 1) + `<g id="bk${i}" style="opacity:${d ? 1 : 0};transition:opacity .6s">${BASKET(x + 70, y + 40, 1)}</g>`).join('') + JESUS(480, 380, 1, { armR: 'M12 -66 Q24 -80 26 -96', armL: 'M-12 -66 Q-24 -80 -26 -96' }),
      quiz: { q: { en: 'What did Jesus do before he shared the bread?', it: 'Che cosa fece Gesù prima di distribuire il pane?' }, o: [{ en: 'He gave thanks', it: 'Rese grazie' }, { en: 'He sent everyone home', it: 'Mandò tutti a casa' }, { en: 'He bought more bread', it: 'Comprò altro pane' }], a: 0 } },

    { key: 'baskets', ...B.steps({ act: 'collect', n: 12, label: { en: 'Tap the leftovers to fill the baskets', it: 'Tocca gli avanzi per riempire le ceste' }, guard: (el) => !el.dataset.c,
        update: (a, k, el) => { el.dataset.c = 1; el.innerHTML = BASKET(+el.dataset.x, +el.dataset.y, 1); }, done: { en: 'Twelve baskets full of leftovers!', it: 'Dodici ceste piene di avanzi!' } }),
      v: ['f13'],
      t: { en: 'Twelve baskets', it: 'Dodici ceste' },
      n: { en: 'When everyone had had enough to eat, Jesus told his disciples to gather the pieces that were left over, so that nothing would be wasted (John 6:12). Tap each basket to fill it.',
           it: 'Quando tutti furono saziati, Gesù disse ai suoi discepoli di raccogliere i pezzi avanzati, perché nulla andasse perduto (Giovanni 6:12). Tocca ogni cesta per riempirla.' },
      art: (d) => HILL + B.crowd(60, 330, 22, 3, .45, 40) + Array.from({ length: 12 }, (_, i) => { const x = 110 + (i % 6) * 140, y = 440 + Math.floor(i / 6) * 70;
        return `<g data-act="collect" data-x="${x}" data-y="${y}" tabindex="0" role="button" aria-label="basket"${d ? ' data-c="1"' : ''}>${BASKET(x, y, d)}<rect x="${x - 30}" y="${y - 40}" width="60" height="44" fill="transparent"/></g>`; }).join(''),
      quiz: { memory: 1, q: { en: '“Here is a boy with five small barley loaves and two small ____.”', it: '«C’è qui un ragazzo che ha cinque pani d’orzo e due ____».' }, o: [{ en: 'apples', it: 'mele' }, { en: 'cakes', it: 'focacce' }, { en: 'fish', it: 'pesci' }], a: 2 } }
  ],
  notes: {
    en: `<p><b>Four Gospels.</b> This is the only miracle (apart from the resurrection) told in all four Gospels: Matthew 14, Mark 6, Luke 9 and John 6. The game combines details from Mark and John, and gives references for each.</p>
<p><b>“Five thousand men”.</b> The Gospels count the men; Matthew 14:21 adds that women and children were there too, so the crowd was larger.</p>
<p><b>Half a year’s wages.</b> The Greek says two hundred denarii; one denarius was about a day’s pay for a labourer. The NIV says “half a year’s wages”, and the Nuova Riveduta says “duecento denari”.</p>
<p><b>Barley bread.</b> Only John mentions that the loaves were barley, the cheaper bread of poorer people.</p>`,
    it: `<p><b>Quattro Vangeli.</b> È l’unico miracolo (oltre alla risurrezione) raccontato in tutti e quattro i Vangeli: Matteo 14, Marco 6, Luca 9 e Giovanni 6. Il gioco unisce dettagli di Marco e di Giovanni e indica i riferimenti.</p>
<p><b>«Cinquemila uomini».</b> I Vangeli contano gli uomini; Matteo 14:21 aggiunge che c’erano anche donne e bambini, quindi la folla era più numerosa.</p>
<p><b>Duecento denari.</b> Un denaro era più o meno la paga di una giornata di lavoro. La NIV dice «half a year’s wages» (la paga di metà anno); la Nuova Riveduta dice «duecento denari».</p>
<p><b>Pane d’orzo.</b> Solo Giovanni dice che i pani erano d’orzo, il pane più economico della gente povera.</p>`
  },
  living: {
    title: { en: 'Half a Granola Bar, Full Joy', it: 'Mezza barretta, gioia piena' },
    verse: { en: 'John 6:9, 11', it: 'Giovanni 6:9, 11' },
    story: {
      en: 'After a dusty soccer scrimmage, Jonas rummaged in his lunchbox and found only one squished granola bar and two apple slices—while his teammate Mateo had forgotten his snack completely. At first Jonas thought, “One tiny bar isn’t enough for two hungry kids!” Then he remembered the boy in John 6:9 who handed Jesus five small barley loaves and two fish. Jonas whispered thanks, broke the bar right down the middle, and shared it with Mateo. Seeing that, two other kids pulled out pretzels and clementines until the whole bench was laughing and full! When we offer Jesus our little bit with thankfulness, he multiplies kindness.',
      it: 'Dopo una partita di calcio polverosa, Giona cercò nello zaino e trovò soltanto una barretta ai cereali un po’ schiacciata e due fette di mela, mentre il suo compagno Matteo aveva dimenticato la merenda. Sulle prime pensò: «Una barretta è troppo piccola per due ragazzi affamati!» Poi ricordò il ragazzo di Giovanni 6:9 che offrì a Gesù cinque pani d’orzo e due pesci. Giona ringraziò Dio in silenzio e divise la barretta esattamente a metà. Vedendolo, altri due compagni tirarono fuori salatini e mandarini finché tutta la panchina fece merenda insieme! Quando mettiamo il nostro poco nelle mani di Gesù con gratitudine, lui moltiplica la gioia.'
    },
    tryIt: {
      en: 'Share something small you enjoy today—a snack, a turn, or your time—and thank Jesus before you give it.',
      it: 'Condividi oggi qualcosa di piccolo che ti piace — una merenda, un gioco o il tuo tempo — ringraziando Gesù.'
    }
  }
});
}
