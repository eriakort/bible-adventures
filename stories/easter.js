/* Easter: from Palm Sunday to the empty tomb — Mark 11, Luke 22–23, John 19–20, Matthew 27–28 */
{
const B = window.BA, P = B.person, J = B.jesus;
const LK = { en: 'Luke ', it: 'Luca ' }, JN = { en: 'John ', it: 'Giovanni ' }, MT = { en: 'Matthew ', it: 'Matteo ' };
const DONKEY = `<g id="donkey" data-egg="donkey" style="cursor:pointer"><ellipse cy="-36" rx="30" ry="14" fill="#8a8378"/><path d="M24 -42 Q40 -60 48 -58 L54 -46 Q44 -40 30 -34Z" fill="#8a8378"/><path d="M42 -58 l-2 -18 l6 16 M48 -58 l4 -18 l2 18" fill="#8a8378" stroke="#6f6a61"/><circle cx="46" cy="-52" r="1.6" fill="#222"/><path d="M-20 -26v26M-8 -26v26M10 -26v26M20 -26v26" stroke="#7a736a" stroke-width="5" stroke-linecap="round"/><path d="M-30 -36 q-10 6 -8 18" stroke="#7a736a" stroke-width="3" fill="none"/></g>`;
const CITY = `<path d="M420 320 V200 h540 V320Z" fill="#d9c08f"/>${Array.from({ length: 22 }, (_, i) => `<rect x="${420 + i * 25}" y="188" width="14" height="14" fill="#d9c08f"/>`).join('')}<path d="M600 320 V250 Q640 214 680 250 V320Z" fill="#5a3d22"/><rect x="760" y="150" width="140" height="50" fill="#e6d6b2"/><path d="M750 150 h160 l-10 -20 h-140z" fill="#c9a56a"/>`;
const PALM = '<path d="M28 -100 q10 -30 0 -60" stroke="#4d7426" stroke-width="3" fill="none"/>' + [0, 1, 2, 3, 4].map((i) => `<path d="M${30 + (i % 2 ? 2 : -2)} ${-110 - i * 10} q${i % 2 ? 16 : -16} -2 ${i % 2 ? 22 : -22} 8" stroke="#5f8f3a" stroke-width="4" fill="none"/>`).join('');
const WAVERS = [[120, 500], [200, 510], [290, 500], [760, 500], [850, 510]];
const waver = (i, up) => { const [x, y] = WAVERS[i]; return P({ x, y, s: 1.1, tunic: B.PALETTE[i + 2], hair: '#2a1a0c', beard: i % 2, veil: i % 2 ? '' : B.PALETTE[i], robe: !(i % 2), armR: up ? 'M12 -66 Q24 -80 28 -100' : undefined, over: up ? PALM : '' }); };
const TOMB = (open) => `<path d="M520 470 Q520 200 760 190 Q960 190 960 300 V470Z" fill="#9a8f80"/><path d="M520 470 Q560 300 700 290 Q860 300 900 470Z" fill="#a8a092"/>
  <path d="M640 470 V390 Q680 350 720 390 V470Z" fill="${open ? '#1c1814' : '#2a241e'}"/>${open ? `<circle cx="810" cy="420" r="58" fill="#8a8378" stroke="#5f584e" stroke-width="4"/>` : `<circle cx="680" cy="420" r="58" fill="#8a8378" stroke="#5f584e" stroke-width="4"/><path d="M640 380 l80 80" stroke="#7a2a20" stroke-width="2"/><circle cx="680" cy="420" r="8" fill="#b3372b"/>`}`;
const GARDEN = (sky) => B.SKY(sky) + `<path d="M0 420 Q480 390 960 420 V540 H0Z" fill="#7d9c3e"/>` + [[80, 420], [200, 400], [380, 410]].map(([x, y]) => `<g data-egg="palm" style="cursor:pointer"><path d="M${x} ${y} v-60" stroke="#6b4423" stroke-width="8"/><circle cx="${x}" cy="${y - 80}" r="36" fill="#5f8f3a"/><circle cx="${x - 14}" cy="${y - 90}" r="20" fill="#78a84a"/></g>`).join('');
const WOMEN = (x, y) => [['#c9774a', '#5b7fa6'], ['#b98a6a', '#7a5a3a'], ['#d8b98a', '#8a5a3a']].map(([t, v], i) => P({ x: x + i * 60, y: y + (i % 2) * 6, s: 1.1, tunic: t, veil: v, robe: 1, over: i ? '' : '<rect x="14" y="-56" width="18" height="14" rx="3" fill="#c9a26a" stroke="#7a5230"/>' })).join('');

B.register({
  id: 'easter',
  title: { en: 'Jesus Is Risen', it: 'Gesù è risorto' },
  ref: { en: 'The four Gospels', it: 'I quattro Vangeli' },
  book: { en: 'Mark ', it: 'Marco ' },
  cover: 4,
  defs: `<defs>${DONKEY}</defs>`,
  V: {
    e119: { r: '11:9', en: 'Those who went ahead and those who followed shouted, ‘Hosanna!’ ‘Blessed is he who comes in the name of the LORD!’', it: 'Coloro che andavano avanti e coloro che venivano dietro gridavano: «Osanna! Benedetto colui che viene nel nome del Signore!»' },
    e2219: { b: LK, r: '22:19b', en: '…‘This is my body given for you; do this in remembrance of me.’', it: '…«Questo è il mio corpo che è dato per voi; fate questo in memoria di me».' },
    e1930: { b: JN, r: '19:30', en: 'When he had received the drink, Jesus said, ‘It is finished.’ With that, he bowed his head and gave up his spirit.', it: 'Quando Gesù ebbe preso l’aceto, disse: «È compiuto!» E chinato il capo rese lo spirito.' },
    e2760: { b: MT, r: '27:60a', en: 'and placed it in his own new tomb that he had cut out of the rock…', it: 'e lo depose nella propria tomba nuova, che aveva fatto scavare nella roccia…' },
    e286: { b: MT, r: '28:6', en: 'He is not here; he has risen, just as he said. Come and see the place where he lay.', it: 'Egli non è qui, perché è risuscitato come aveva detto; venite a vedere il luogo dove giaceva.' },
    e2016: { b: JN, r: '20:16', en: 'Jesus said to her, ‘Mary.’ She turned towards him and cried out in Aramaic, ‘Rabboni!’ (which means ‘Teacher’).', it: 'Gesù le disse: «Maria!» Ella, voltatasi, gli disse in ebraico: «Rabbunì!», che vuol dire: «Maestro!»' },
    e1125: { b: JN, r: '11:25a', en: 'Jesus said to her, ‘I am the resurrection and the life. The one who believes in me will live, even though they die;', it: 'Gesù le disse: «Io sono la risurrezione e la vita; chi crede in me, anche se muore, vivrà,' }
  },
  scenes: [
    { key: 'hosanna', ...B.steps({ act: 'wave', n: 5, sfx: 'step', label: { en: 'Tap the people to wave branches', it: 'Tocca le persone per agitare i rami' }, guard: (el) => !el.dataset.w,
        update: (a, k, el) => { el.dataset.w = 1; el.innerHTML = waver(+el.dataset.i, 1); }, done: { en: '“Hosanna!”', it: '«Osanna!»' } }),
      v: ['e119'],
      t: { en: 'Hosanna!', it: 'Osanna!' },
      n: { en: 'Jesus rode into Jerusalem on a young donkey, a colt that no one had ever ridden (Mark 11:2, 7). Many people spread their cloaks on the road, and others spread branches they had cut in the fields (11:8). John says they took palm branches (John 12:13). Tap the people to wave their branches!',
           it: 'Gesù entrò a Gerusalemme montato su un puledro d’asino su cui nessuno era mai salito (Marco 11:2, 7). Molti stendevano i loro mantelli sulla strada e altri delle fronde tagliate nei campi (11:8). Giovanni dice che presero rami di palma (Giovanni 12:13). Tocca le persone per agitare i rami!' },
      art: (d) => B.SKY() + CITY + `<path d="M0 400 Q480 380 960 400 V540 H0Z" fill="url(#fl)"/><path d="M340 540 Q420 440 560 410 L640 410 Q560 450 520 540Z" fill="#c99b62"/>` +
        [[400, 500, '#b8402e'], [470, 460, '#3d6fa0'], [530, 430, '#d4a72c']].map(([x, y, c]) => `<path d="M${x - 30} ${y} q30 -8 60 0 l-4 8 q-26 -6 -52 0z" fill="${c}"/>`).join('') +
        `<g class="bob"><use href="#donkey" transform="translate(470 470) scale(1.4)"/>${J(456, 430, 1.1, { robe: 0, armL: 'M-12 -66 Q-4 -50 6 -46' })}</g>` +
        WAVERS.map((_, i) => `<g data-act="wave" data-i="${i}" tabindex="0" role="button" aria-label="person"${d ? ' data-w="1"' : ''}><rect x="${WAVERS[i][0] - 30}" y="${WAVERS[i][1] - 130}" width="60" height="140" fill="transparent"/>${waver(i, d)}</g>`).join(''),
      quiz: { q: { en: 'What did the crowd shout?', it: 'Che cosa gridava la folla?' }, o: [{ en: '“Hosanna!”', it: '«Osanna!»' }, { en: '“Long live Caesar!”', it: '«Viva Cesare!»' }, { en: '“Go away!”', it: '«Vattene!»' }], a: 0 } },

    { key: 'supper', task: 1, v: ['e2219'], redrawOnDone: 1,
      t: { en: 'The Last Supper', it: 'L’ultima cena' },
      n: { en: 'On the night before he died, Jesus ate the Passover meal with his twelve disciples in a large upstairs room (Luke 22:7–14). He took bread, gave thanks, broke it and gave it to them (22:19). Tap the bread.',
           it: 'La sera prima di morire, Gesù mangiò la cena di Pasqua con i dodici discepoli in una grande sala al piano di sopra (Luca 22:7-14). Prese del pane, rese grazie, lo spezzò e lo diede loro (22:19). Tocca il pane.' },
      art: (d) => `<rect width="960" height="540" fill="#3a2c22"/><rect y="400" width="960" height="140" fill="#5a4030"/><circle cx="480" cy="130" r="120" fill="#f6b84a" opacity=".12"/><path d="M470 150 h20 v12 h-20z" fill="#9a8f80"/><path class="flicker" d="M480 150 q-6 -12 0 -20 q6 8 0 20" fill="#f6b84a"/>` +
        Array.from({ length: 12 }, (_, i) => { const x = 120 + i * 66 + (i > 5 ? 80 : 0); return B.kneel({ x, y: 420, s: .9, tunic: B.PALETTE[i % 8], hair: '#2a1a0c', skin: '#c48654' }).replace('scale(0.9)', i > 5 ? 'scale(-0.9 0.9)' : 'scale(0.9)'); }).join('') +
        `<rect x="80" y="420" width="800" height="26" rx="6" fill="#7a5230"/>` + B.kneel({ x: 520, y: 420, s: 1, tunic: '#ece2cc', hair: '#3b2414', skin: '#b98256' }) +
        `<g data-act="bread" tabindex="0" role="button" aria-label="bread">${d ? `<ellipse cx="470" cy="412" rx="16" ry="9" fill="#d9a55e"/><ellipse cx="506" cy="412" rx="16" ry="9" fill="#d9a55e"/>` : `<ellipse cx="490" cy="410" rx="30" ry="12" fill="#d9a55e" stroke="#9a6a2a" stroke-width="2"/><circle class="ring" cx="490" cy="405" r="44" fill="none" stroke="#fff" stroke-width="4"/>`}<rect x="440" y="380" width="100" height="50" fill="transparent"/></g><path d="M600 420 v-24 h20 v24" fill="#8a3a3a"/>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'bread') { a.fx('sparkle', 490, 405); a.done({ en: 'He broke the bread and gave it to them.', it: 'Spezzò il pane e lo diede loro.' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the bread', it: 'Tocca il pane' })}</span>`,
      quiz: { q: { en: 'What did Jesus ask his disciples to do?', it: 'Che cosa chiese Gesù ai suoi discepoli?' }, o: [{ en: 'Do this in remembrance of me', it: 'Fate questo in memoria di me' }, { en: 'Go home and sleep', it: 'Andate a casa a dormire' }, { en: 'Bake more bread', it: 'Cuocete altro pane' }], a: 0 } },

    { key: 'cross', v: ['e1930'],
      t: { en: 'The cross', it: 'La croce' },
      n: { en: 'That night Jesus was arrested. Although he had done nothing wrong, he was sentenced to death. He was crucified on a hill outside the city, between two criminals (Luke 23:32–33). From noon until three in the afternoon, darkness came over the whole land (23:44). Some women who loved Jesus watched from a distance (Mark 15:40). The Bible says that Christ died for our sins (1 Corinthians 15:3).',
           it: 'Quella notte Gesù fu arrestato. Anche se non aveva fatto nulla di male, fu condannato a morte. Fu crocifisso su una collina fuori dalla città, in mezzo a due malfattori (Luca 23:32-33). Da mezzogiorno fino alle tre del pomeriggio si fecero tenebre su tutto il paese (23:44). Alcune donne che amavano Gesù guardavano da lontano (Marco 15:40). La Bibbia dice che Cristo morì per i nostri peccati (1 Corinzi 15:3).' },
      art: () => `<rect width="960" height="540" fill="#2a2a34"/><path d="M0 320 Q300 200 560 240 Q760 270 960 330 V540 H0Z" fill="#3a3a40"/>` +
        [[420, 236, .7], [500, 226, .85], [580, 236, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#16161c"><rect x="-4" y="-90" width="8" height="90"/><rect x="-34" y="-74" width="68" height="7"/><circle cy="-80" r="7"/><path d="M-30 -70 L0 -60 L30 -70 L4 -54 V-20 h-8 V-54Z"/></g>`).join('') +
        `<g opacity=".9">${WOMEN(120, 500)}</g>`,
      quiz: { q: { en: 'What did Jesus say just before he died?', it: 'Che cosa disse Gesù poco prima di morire?' }, o: [{ en: '“It is finished.”', it: '«È compiuto!»' }, { en: '“I give up.”', it: '«Mi arrendo.»' }, { en: '“Goodbye.”', it: '«Addio.»' }], a: 0 } },

    { key: 'tomb', v: ['e2760'],
      t: { en: 'The tomb', it: 'La tomba' },
      n: { en: 'Joseph of Arimathea, a rich man who was a follower of Jesus, asked Pilate for Jesus’ body. He wrapped it in clean linen (Matthew 27:57–59), placed it in his own new tomb, and rolled a big stone in front of the entrance (27:60). The next day the tomb was sealed and soldiers guarded it (27:66).',
           it: 'Giuseppe d’Arimatea, un uomo ricco che era discepolo di Gesù, chiese a Pilato il corpo di Gesù. Lo avvolse in un lenzuolo pulito (Matteo 27:57-59), lo depose nella propria tomba nuova e rotolò una grande pietra davanti all’entrata (27:60). Il giorno dopo la tomba fu sigillata e sorvegliata da soldati (27:66).' },
      art: () => GARDEN({ sky: 'night', far: false, moonX: 160 }) + TOMB(0) + [560, 900].map((x) => P({ x, y: 480, s: 1.05, tunic: '#9b3b2a', hair: '#2a1a0c', under: '<path d="M22 -118 L22 2" stroke="#5e3d1d" stroke-width="3"/>', over: '<path d="M-14 -92 Q0 -112 14 -92Z" fill="#8a8a8a"/><rect x="-26" y="-74" width="14" height="40" rx="4" fill="#b8402e"/>' })).join(''),
      quiz: { q: { en: 'In whose tomb was Jesus laid?', it: 'In quale tomba fu deposto Gesù?' }, o: [{ en: 'Joseph of Arimathea’s new tomb', it: 'Nella tomba nuova di Giuseppe d’Arimatea' }, { en: 'King David’s tomb', it: 'Nella tomba del re Davide' }, { en: 'A tomb in Bethlehem', it: 'In una tomba a Betlemme' }], a: 0 } },

    { key: 'risen', task: 1, v: ['e286'], redrawOnDone: 1,
      t: { en: 'He has risen!', it: 'È risuscitato!' },
      n: { en: 'Very early on the first day of the week, just after sunrise, some women went to the tomb with spices. They wondered who would roll the stone away. But when they looked up, the stone had already been rolled away (Mark 16:1–4). An angel spoke to them. Tap the tomb to look inside.',
           it: 'Molto presto, il primo giorno della settimana, al levar del sole, alcune donne andarono alla tomba con degli aromi. Si chiedevano chi avrebbe rotolato via la pietra. Ma alzando gli occhi videro che la pietra era già stata rotolata (Marco 16:1-4). Un angelo parlò loro. Tocca la tomba per guardare dentro.' },
      nDone: { en: 'The tomb was empty! Only the strips of linen were lying there (John 20:5–7).', it: 'La tomba era vuota! C’erano soltanto le fasce di lino per terra (Giovanni 20:5-7).' },
      art: (d) => GARDEN({ sky: 'dawn', far: false, sunX: 130, sunY: 300 }) + TOMB(1) + B.angel(820, 330, 90) + WOMEN(330, 486) +
        `<g data-act="look" tabindex="0" role="button" aria-label="tomb">${d ? `<path d="M648 470 V396 Q680 362 712 396 V470Z" fill="#3a332a"/><path d="M656 462 h44 l-4 -8 h-36z" fill="#efe9df"/><path d="M664 446 h28" stroke="#efe9df" stroke-width="5"/>` : '<circle class="ring" cx="680" cy="420" r="60" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="630" y="370" width="100" height="100" fill="transparent"/></g>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'look') { a.sfx('win'); a.fx('sparkle', 680, 420); a.done({ en: 'He is not here!', it: 'Egli non è qui!' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the tomb', it: 'Tocca la tomba' })}</span>`,
      quiz: { q: { en: 'What did the angel tell the women?', it: 'Che cosa disse l’angelo alle donne?' }, o: [{ en: 'He is sleeping inside', it: 'Sta dormendo lì dentro' }, { en: 'He is not here; he has risen', it: 'Non è qui, è risuscitato' }, { en: 'Come back tomorrow', it: 'Tornate domani' }], a: 1 } },

    { key: 'mary', task: 1, v: ['e2016'], vDone: ['e1125'], redrawOnDone: 1,
      t: { en: '“Mary!”', it: '«Maria!»' },
      n: { en: 'Mary Magdalene stood outside the tomb crying. She saw Jesus standing there, but she didn’t recognise him. She thought he was the gardener (John 20:11–15). Tap the man in the garden.',
           it: 'Maria Maddalena stava fuori dalla tomba e piangeva. Vide Gesù in piedi, ma non lo riconobbe: pensava che fosse il giardiniere (Giovanni 20:11-15). Tocca l’uomo nel giardino.' },
      nDone: { en: 'Mary ran to tell the disciples, “I have seen the Lord!” (20:18). Later Jesus appeared to his disciples, and to more than five hundred people at once (1 Corinthians 15:6). Jesus had once said to Mary’s friend Martha:', it: 'Maria corse ad annunciare ai discepoli che aveva visto il Signore (20:18). Più tardi Gesù apparve ai discepoli e a più di cinquecento persone in una volta (1 Corinzi 15:6). Un giorno Gesù aveva detto a Marta:' },
      art: (d) => GARDEN({ sky: 'dawn', far: false, sunX: 840, sunY: 200 }) + TOMB(1) + P({ x: 330, y: 490, s: 1.25, tunic: '#c9774a', veil: '#5b7fa6', robe: 1, armL: d ? 'M-12 -66 Q-24 -80 -26 -96' : undefined, armR: d ? 'M12 -66 Q24 -80 26 -96' : undefined }) +
        `<g data-act="gardener" tabindex="0" role="button" aria-label="Jesus">${J(170, 486, 1.3, d ? { armR: 'M12 -66 Q28 -66 36 -60' } : {})}${d ? '' : '<circle class="ring" cx="170" cy="420" r="70" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="120" y="340" width="100" height="160" fill="transparent"/></g>`,
      act: (el, a) => { if (!a.st.done && el.dataset.act === 'gardener') { a.sfx('win'); a.fx('sparkle', 250, 430); a.done({ en: '“Mary!” “Rabboni!”', it: '«Maria!» «Rabbunì!»' }); } },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the man in the garden', it: 'Tocca l’uomo nel giardino' })}</span>`,
      quiz: { memory: 1, q: { en: '“I am the resurrection and the ____.”', it: '«Io sono la risurrezione e la ____».' }, o: [{ en: 'light', it: 'luce' }, { en: 'life', it: 'vita' }, { en: 'way', it: 'via' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>The crucifixion.</b> The game shows the cross only as small, dark shapes far away, and tells the rest in the narration. You know your children best: you may want to play this story together.</p>
<p><b>Four accounts.</b> Each Gospel tells Easter with different details: which women went to the tomb, and whether one or two angels were seen. Each scene takes its details from the verses it cites, and the game doesn’t try to combine every detail.</p>
<p><b>Angels.</b> Shown only as light, as in the rest of the game.</p>
<p><b>Partial verses.</b> Some verses are shown in part (marked with “…” and a letter after the number), because only part of the text could be retrieved. Read the full verses together in your Bible.</p>`,
    it: `<p><b>La crocifissione.</b> Il gioco mostra la croce solo come piccole sagome scure in lontananza, e racconta il resto nella narrazione. Voi conoscete i vostri figli meglio di chiunque altro: potreste voler giocare questa storia insieme a loro.</p>
<p><b>Quattro racconti.</b> Ogni Vangelo racconta la Pasqua con dettagli diversi: quali donne andarono alla tomba, e se furono visti uno o due angeli. Ogni scena prende i dettagli dai versetti che cita, senza cercare di unire tutti i dettagli.</p>
<p><b>Gli angeli.</b> Mostrati solo come luce, come nel resto del gioco.</p>
<p><b>Versetti parziali.</b> Alcuni versetti sono mostrati in parte (segnati con «…» e una lettera dopo il numero), perché è stato possibile recuperarne solo una parte. Leggete i versetti completi insieme nella vostra Bibbia.</p>`
  },
  living: {
    title: { en: 'The Butterfly on Grandpa’s Bench', it: 'La farfalla sulla panchina del nonno' },
    verse: { en: 'Matthew 28:6; John 11:25', it: 'Matteo 28:6; Giovanni 11:25' },
    story: {
      en: 'When Ava’s grandpa went to be with Jesus, the garden bench where they used to read together felt very quiet and sad. On Easter morning, a bright yellow butterfly drifted right onto the wooden armrest! Mom squeezed Ava’s hand and read John 11:25: “I am the resurrection and the life. The one who believes in me will live, even though they die.” Because Jesus really walked out of the empty tomb (Matthew 28:6), goodbyes are never forever for those who trust him. Ava wiped a tear, smiled at the sunshine, and ran inside to share that living hope—just like Mary ran from the garden!',
      it: 'Quando il nonno di Ava andò in cielo con Gesù, la panchina del giardino dove leggevano insieme sembrava troppo silenziosa e triste. La mattina di Pasqua, una farfalla giallo brillante si posò proprio sul bracciolo di legno! Mamma strinse la mano di Ava e lesse Giovanni 11:25: «Io sono la risurrezione e la vita; chi crede in me, anche se muore, vivrà». Poiché Gesù è davvero uscito dalla tomba vuota (Matteo 28:6), gli addii non sono mai per sempre per chi confida in lui. Ava asciugò una lacrima, sorrise al sole e corse in casa a portare quella gioia, proprio come Maria corse dal giardino!'
    },
    tryIt: {
      en: 'Share the good news that Jesus is alive with someone you love, or cheer up someone who feels sad with his hope.',
      it: 'Condividi la bella notizia che Gesù è vivo con chi ami, o incoraggia oggi qualcuno che è triste con la sua speranza.'
    }
  }
});
}
