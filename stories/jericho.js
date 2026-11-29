/* The Walls of Jericho — Joshua 2 and 6 */
{
const B = window.BA, P = B.person;
const joshua = (x, y, s, o = {}) => P({ x, y, s, tunic: '#5a6a3a', hair: '#d8d2c6', beard: 2, ...o,
  under: '<path d="M26 -120 L26 2" stroke="#5e3d1d" stroke-width="4"/><path d="M26 -132 l-4 12 h8z" fill="#777"/>' });
const rahab = (x, y, s, o = {}) => P({ x, y, s, tunic: '#b8402e', veil: '#d4a72c', robe: 1, skin: '#c48654', ...o });
const HORN = '<path d="M18 -70 Q40 -74 46 -92 Q48 -100 42 -102 Q40 -86 18 -78Z" fill="#e8d9b8" stroke="#a8946a" stroke-width="1.5"/>';
const priest = (x, y, s = 1) => P({ x, y, s, tunic: '#f2efe6', hair: '#3b2414', beard: 1, robe: 1, armR: 'M12 -66 Q18 -72 20 -74', over: HORN });
const ARK = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -62 H70" stroke="#8a6a1a" stroke-width="5"/><rect x="-36" y="-84" width="72" height="34" rx="2" fill="#e0b23c" stroke="#a8841a" stroke-width="2"/><path d="M-30 -84 Q-30 -110 -6 -100 M30 -84 Q30 -110 6 -100" stroke="#e0b23c" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const soldier = (x, y, s, c) => P({ x, y, s, tunic: c, hair: '#2a1a0c', beard: 1, under: '<path d="M22 -118 L22 2" stroke="#5e3d1d" stroke-width="3"/><path d="M22 -128 l-3 10 h6z" fill="#777"/>', over: '<path d="M-13 -92 Q0 -108 13 -92Z" fill="#8a6a4a"/>' });
/* The marching procession: armed men, seven priests with rams' horns, the ark, then the rear guard (Joshua 6:8–9). */
function procession() {
  let s = '';
  for (let i = 0; i < 4; i++) s += soldier(-40 - i * 34, 500, .8, ['#5b7fa6', '#3f6f8a', '#6a7a3a', '#8a5a3a'][i]);
  for (let i = 0; i < 7; i++) s += priest(-190 - i * 34, 500, .8);
  s += ARK(-470, 452, .8) + priest(-490, 500, .8) + priest(-450, 500, .8);
  for (let i = 0; i < 4; i++) s += soldier(-540 - i * 34, 500, .8, ['#a35b3a', '#5b7fa6', '#c9774a', '#3f6f8a'][i]);
  return s;
}
/* Jericho on its hill. Rahab's house is built into the wall (Joshua 2:15). */
function jericho(o = {}) {
  let s = `<path d="M100 420 Q200 300 480 290 Q760 300 860 420Z" fill="#b98a52"/>`;
  s += `<g>${Array.from({ length: 20 }, (_, i) => `<rect x="${250 + i * 24}" y="200" width="22" height="60" fill="#c9a26a"/>${i % 3 ? '' : `<rect x="${258 + i * 24}" y="214" width="8" height="10" fill="#5a3d22"/>`}`).join('')}</g>`;
  const segs = [[180, 0], [240, 1], [300, 0], [360, 1], [420, 0], [480, 1], [540, 0], [660, 1], [720, 0]];
  s += segs.map(([x, t], i) => {
    const r = (i % 2 ? 1 : -1) * (12 + (i * 7) % 18);
    const cls = o.fallen ? 'crumbled' : o.falling ? 'crumble' : '';
    return `<g class="${cls}" style="--r:${r}deg;animation-delay:${(i % 4) * .12}s"><rect x="${x}" y="${t ? 220 : 240}" width="60" height="${t ? 100 : 80}" fill="${t ? '#a87a45' : '#b8884f'}" stroke="#8a5a2b" stroke-width="2"/>${Array.from({ length: 4 }, (_, j) => `<rect x="${x + j * 16}" y="${(t ? 220 : 240) - 12}" width="10" height="12" fill="${t ? '#a87a45' : '#b8884f'}"/>`).join('')}${t ? '' : `<path d="M${x} ${270} h60 M${x} ${295} h60" stroke="#9a6a3a" stroke-width="2"/>`}</g>`;
  }).join('');
  s += `<g><rect x="600" y="230" width="60" height="90" fill="#c99b62" stroke="#8a5a2b" stroke-width="2"/><rect x="618" y="256" width="22" height="20" fill="#3a2a1a"/>${o.cord ? '<path d="M638 266 q6 30 -2 60" stroke="#d01f1f" stroke-width="4" fill="none"/>' : ''}</g>`;
  return s;
}

B.register({
  id: 'jericho',
  title: { en: 'The Walls of Jericho', it: 'Le mura di Gerico' },
  ref: { en: 'Joshua 2 and 6', it: 'Giosuè 2 e 6' },
  book: { en: 'Joshua ', it: 'Giosuè ' },
  cover: 4,
  V: {
    s2: { r: '6:2', en: 'Then the LORD said to Joshua, ‘See, I have delivered Jericho into your hands, along with its king and its fighting men.', it: 'E il Signore disse a Giosuè: «Vedi, io do in tua mano Gerico, il suo re, i suoi prodi guerrieri.' },
    s3: { r: '6:3', en: 'March round the city once with all the armed men. Do this for six days.', it: 'Voi tutti dunque, uomini di guerra, marciate intorno alla città, facendone il giro una volta. Così farai per sei giorni;' },
    s4: { r: '6:4', en: 'Make seven priests carry trumpets of rams’ horns in front of the ark. On the seventh day, march round the city seven times, with the priests blowing the trumpets.', it: 'e sette sacerdoti porteranno davanti all’arca sette trombe squillanti; il settimo giorno farete il giro della città sette volte, e i sacerdoti suoneranno le trombe.' },
    s10: { r: '6:10', en: 'But Joshua had commanded the army, ‘Do not give a war cry, do not raise your voices, do not say a word until the day I tell you to shout. Then shout!’', it: 'Giosuè aveva dato al popolo quest’ordine: «Non gridate, fate che non si oda neppure la vostra voce e non vi esca parola di bocca, fino al giorno che io vi dirò: “Gridate!” Allora griderete».' },
    s14: { r: '6:14', en: 'So on the second day they marched round the city once and returned to the camp. They did this for six days.', it: 'Il secondo giorno girarono intorno alla città una volta, e poi tornarono all’accampamento. Così fecero per sei giorni.' },
    s20: { r: '6:20', en: 'When the trumpets sounded, the army shouted, and at the sound of the trumpet, when the men gave a loud shout, the wall collapsed; so everyone charged straight in, and they took the city.', it: 'Il popolo dunque gridò e i sacerdoti suonarono le trombe; e quando il popolo udì il suono delle trombe lanciò un gran grido, e le mura crollarono. Il popolo salì nella città, ciascuno diritto davanti a sé, e s’impadronirono della città.' },
    s25: { r: '6:25', en: 'But Joshua spared Rahab the prostitute, with her family and all who belonged to her, because she hid the men Joshua had sent as spies to Jericho – and she lives among the Israelites to this day.', it: 'Ma a Raab, la prostituta, alla famiglia di suo padre e a tutti i suoi Giosuè lasciò la vita; e lei ha abitato in mezzo a Israele fino ad oggi, perché aveva nascosto gli esploratori che Giosuè aveva mandato a Gerico.' }
  },
  scenes: [
    { key: 'rahab', task: 1,
      t: { en: 'Rahab hides the spies', it: 'Raab nasconde gli esploratori' },
      n: { en: 'Before Israel crossed into Canaan, Joshua sent two spies to look at Jericho. They stayed at the house of a woman named Rahab. When the king of Jericho sent men to find them, Rahab took the spies up to her roof and hid them under stalks of flax (Joshua 2:1–6). Tap the flax to hide each spy!',
           it: 'Prima che Israele entrasse in Canaan, Giosuè mandò due esploratori a osservare Gerico. Alloggiarono a casa di una donna di nome Raab. Quando il re di Gerico mandò a cercarli, Raab fece salire gli esploratori sul tetto e li nascose sotto gli steli di lino (Giosuè 2:1-6). Tocca il lino per nascondere ogni esploratore!' },
      nDone: { en: 'Rahab told the spies she knew the LORD had given them the land (2:9). Her house was part of the city wall, so she let them down by a rope through her window (2:15). They promised to save her family if she tied a scarlet cord in that window (2:18–21).',
               it: 'Raab disse agli esploratori che sapeva che il Signore aveva dato loro il paese (2:9). La sua casa era sulle mura della città, così li calò con una fune dalla finestra (2:15). Essi promisero di salvare la sua famiglia se avesse legato una cordicella scarlatta a quella finestra (2:18-21).' },
      art: (d, a) => { const k = d ? 2 : (a.st.k || 0);
        return B.SKY({ sky: 'night', far: false }) + `<rect x="80" y="330" width="800" height="210" fill="#b8884f"/><rect x="80" y="320" width="800" height="16" fill="#9a6a3a"/>` +
          `<g transform="translate(260 318) rotate(90)">${P({ x: 0, y: 0, s: 1.1, tunic: '#5b7fa6', hair: '#2a1a0c', beard: 1 })}</g><g transform="translate(560 318) rotate(90)">${P({ x: 0, y: 0, s: 1.1, tunic: '#6a7a3a', hair: '#3b2414', beard: 1 })}</g>` +
          [0, 1].map((i) => `<g ${i < k ? '' : `data-act="flax" data-i="${i}" tabindex="0" role="button" aria-label="flax"`} style="opacity:${i < k ? 1 : .55}">${i < k ? '' : `<circle class="ring" cx="${200 + i * 300}" cy="285" r="60" fill="none" stroke="#fff" stroke-width="4"/><rect x="${125 + i * 300}" y="225" width="150" height="110" fill="transparent"/>`}${i < k ? Array.from({ length: 9 }, (_, j) => `<path d="M${244 + i * 300} ${292 + j * 3.5} q60 ${j % 2 ? -6 : 6} 126 ${j % 3 ? 2 : -3}" stroke="${j % 2 ? '#c9b26a' : '#b89f58'}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')
            : Array.from({ length: 14 }, (_, j) => `<path d="M${140 + i * 300 + j * 9} 320 q${j % 2 ? 4 : -4} -40 ${j % 3 ? 10 : -6} -70" stroke="#c9b26a" stroke-width="5" fill="none"/>`).join('')}</g>`).join('') +
          rahab(760, 322, 1.2, { armL: 'M-12 -66 Q-26 -66 -34 -60' }); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'flax' || +el.dataset.i < (a.st.k || 0)) return; a.st.k = (a.st.k || 0) + 1; a.sfx('step'); a.fx('dust', el); a.redraw();
        if (a.st.k >= 2) a.done({ en: 'Both spies are hidden!', it: 'Entrambi gli esploratori sono nascosti!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Spies hidden', it: 'Esploratori nascosti' })}</span><span class="slots">${[0,1].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'Where did Rahab hide the two spies?', it: 'Dove nascose Raab i due esploratori?' }, o: [{ en: 'In a deep well', it: 'In un pozzo profondo' }, { en: 'Under flax on her roof', it: 'Sotto il lino sul tetto' }, { en: 'In a cave', it: 'In una grotta' }], a: 1 } },

    { key: 'plan', v: ['s2', 's3', 's4'],
      t: { en: 'God’s plan for Jericho', it: 'Il piano di Dio per Gerico' },
      n: { en: 'Jericho was tightly shut up because of the Israelites. No one went out and no one came in (Joshua 6:1). Then the LORD gave Joshua some very unusual instructions:',
           it: 'Gerico era sbarrata e chiusa per paura degli Israeliti; nessuno ne usciva e nessuno vi entrava (Giosuè 6:1). Allora il Signore diede a Giosuè delle istruzioni molto insolite:' },
      art: () => B.SKY() + jericho() + `<path d="M0 420 Q480 400 960 420 V540 H0Z" fill="url(#fl)"/>` + joshua(170, 500, 1.3) +
        [0, 1, 2, 3, 4, 5, 6].map((i) => priest(300 + i * 40, 506, .85)).join('') + ARK(690, 456, .9) + priest(670, 506, .85) + priest(712, 506, .85) +
        [0, 1, 2, 3].map((i) => soldier(790 + i * 40, 506, .85, ['#5b7fa6', '#3f6f8a', '#6a7a3a', '#8a5a3a'][i])).join(''),
      quiz: { q: { en: 'How many times would they march around the city on the seventh day?', it: 'Quante volte avrebbero fatto il giro della città il settimo giorno?' }, o: [{ en: 'Once', it: 'Una volta' }, { en: 'Three times', it: 'Tre volte' }, { en: 'Seven times', it: 'Sette volte' }], a: 2 } },

    { key: 'six', task: 1, v: ['s10', 's14'],
      t: { en: 'Six quiet days', it: 'Sei giorni in silenzio' },
      n: { en: 'Each day the whole army marched once around the city, with the priests blowing the trumpets in front of the ark. But the people had to stay completely silent. Tap “March” for each day.',
           it: 'Ogni giorno tutto l’esercito faceva una volta il giro della città, con i sacerdoti che suonavano le trombe davanti all’arca. Ma il popolo doveva restare in assoluto silenzio. Tocca «Marcia» per ogni giorno.' },
      art: () => B.SKY() + jericho() + `<path d="M0 420 Q480 400 960 420 V540 H0Z" fill="url(#fl)"/><g id="proc"><g class="bob">${procession()}</g></g>`,
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'march' || a.data.busy) return; a.data.busy = true; a.st.k = (a.st.k || 0) + 1;
        a.sfx('horn');
        const p = a.$('#proc'); p.classList.remove('march'); void p.getBBox(); p.classList.add('march'); a.renderTask();
        setTimeout(() => { if (!a.still()) return; a.data.busy = false; if (a.st.k >= 6) a.done({ en: 'Six days, six marches, not one word!', it: 'Sei giorni, sei giri, nemmeno una parola!' }); else a.renderTask(); }, 2300); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="march" ${a.data.busy ? 'disabled' : ''}>${a.T({ en: 'March', it: 'Marcia' })}</button><span>${a.T({ en: `Day ${a.st.k || 0} of 6`, it: `Giorno ${a.st.k || 0} di 6` })}</span><span class="slots">${[0,1,2,3,4,5].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did Joshua tell the army to do while they marched?', it: 'Che cosa ordinò Giosuè all’esercito durante la marcia?' }, o: [{ en: 'Shout as loud as they could', it: 'Gridare più forte che potevano' }, { en: 'Stay silent until he told them to shout', it: 'Stare in silenzio finché lui non avesse detto di gridare' }, { en: 'Sing songs', it: 'Cantare canzoni' }], a: 1 } },

    { key: 'seventh', task: 1, v: ['s4'],
      t: { en: 'The seventh day', it: 'Il settimo giorno' },
      n: { en: 'On the seventh day they got up at daybreak and marched around the city in the same way, but this time seven times (Joshua 6:15). Tap “March” seven times!',
           it: 'Il settimo giorno si alzarono all’alba e fecero il giro della città nello stesso modo, ma questa volta sette volte (Giosuè 6:15). Tocca «Marcia» sette volte!' },
      art: () => B.SKY({ sky: 'dawn', sunX: 120, sunY: 200 }) + jericho() + `<path d="M0 420 Q480 400 960 420 V540 H0Z" fill="url(#fl)"/><g id="proc"><g class="bob">${procession()}</g></g>`,
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'march' || a.data.busy) return; a.data.busy = true; a.st.k = (a.st.k || 0) + 1;
        a.sfx('horn');
        const p = a.$('#proc'); p.classList.remove('march', 'marchf'); void p.getBBox(); p.classList.add('marchf'); a.renderTask();
        setTimeout(() => { if (!a.still()) return; a.data.busy = false; if (a.st.k >= 7) a.done({ en: 'Seven times around!', it: 'Sette giri!' }); else a.renderTask(); }, 1100); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="march" ${a.data.busy ? 'disabled' : ''}>${a.T({ en: 'March', it: 'Marcia' })}</button><span class="slots">${[0,1,2,3,4,5,6].map((i) => `<i class="${i < (a.st.k || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'What did the seven priests carry in front of the ark?', it: 'Che cosa portavano i sette sacerdoti davanti all’arca?' }, o: [{ en: 'Swords', it: 'Spade' }, { en: 'Torches', it: 'Fiaccole' }, { en: 'Trumpets of rams’ horns', it: 'Trombe' }], a: 2 } },

    { key: 'shout', task: 1, v: ['s20'],
      t: { en: 'The walls come down', it: 'Le mura crollano' },
      n: { en: 'On the seventh time around, when the priests sounded the trumpet blast, Joshua told the army to shout, because the LORD had given them the city (Joshua 6:16). Tap the button and shout!',
           it: 'Al settimo giro, quando i sacerdoti suonarono le trombe, Giosuè disse al popolo di gridare, perché il Signore aveva dato loro la città (Giosuè 6:16). Tocca il pulsante e grida!' },
      art: (d) => B.SKY({ sky: 'dawn', sunX: 120, sunY: 200 }) + `<g id="city">${jericho({ fallen: d, cord: 1 })}</g>` + `<path d="M0 420 Q480 400 960 420 V540 H0Z" fill="url(#fl)"/>` +
        [0, 1, 2, 3, 4, 5, 6].map((i) => priest(120 + i * 42, 506, .85)).join('') + ARK(450, 456, .9) + priest(430, 506, .85) + priest(472, 506, .85) + joshua(560, 508, 1.15, { armL: 'M-12 -66 Q-26 -80 -28 -100' }) +
        [0, 1, 2, 3, 4, 5].map((i) => soldier(640 + i * 50, 512, .9, ['#5b7fa6', '#3f6f8a', '#6a7a3a', '#8a5a3a', '#a35b3a', '#c9774a'][i])).join(''),
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'shout') return; a.sfx('horn'); a.$('#city').innerHTML = jericho({ falling: 1, cord: 1 });
        setTimeout(() => { if (!a.still()) return; a.sfx('crumble'); a.fx('shake'); a.fx('dust', 260, 330); a.fx('dust', 480, 340); a.fx('dust', 700, 330); }, 250);
        a.toast(a.T({ en: 'The wall collapsed!', it: 'Le mura crollarono!' }), 1); setTimeout(() => { if (a.still()) a.done(); }, 1500); },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="shout">${a.T({ en: 'Shout!', it: 'Gridate!' })}</button>`,
      quiz: { q: { en: 'What happened when the people gave a loud shout?', it: 'Che cosa accadde quando il popolo lanciò un gran grido?' }, o: [{ en: 'The gates opened', it: 'Le porte si aprirono' }, { en: 'The wall collapsed', it: 'Le mura crollarono' }, { en: 'The king surrendered', it: 'Il re si arrese' }], a: 1 } },

    { key: 'saved', v: ['s25'],
      t: { en: 'Rahab is saved', it: 'Raab è salvata' },
      n: { en: 'Joshua sent the two spies to Rahab’s house to bring her out, with her father, mother, brothers and everyone who belonged to her, just as they had promised (Joshua 6:22–23).',
           it: 'Giosuè mandò i due esploratori nella casa di Raab a farla uscire, con suo padre, sua madre, i suoi fratelli e tutti i suoi, proprio come avevano promesso (Giosuè 6:22-23).' },
      art: () => B.SKY({ sunX: 820, sunY: 100 }) + jericho({ fallen: 1, cord: 1 }) + `<path d="M0 420 Q480 400 960 420 V540 H0Z" fill="url(#fl)"/>` +
        `<g class="bob">${rahab(420, 506, 1.25)}${P({ x: 340, y: 510, s: 1.15, tunic: '#7a5a3a', hair: '#eeeae2', beard: 2, robe: 1 })}${P({ x: 500, y: 512, s: 1.1, tunic: '#d8b98a', veil: '#9c4a3a', robe: 1 })}${P({ x: 570, y: 514, s: 1.05, tunic: '#5b7fa6', beard: 1 })}${P({ x: 630, y: 518, s: .85, tunic: '#d4a72c', hair: '#3b2414' })}</g>` +
        P({ x: 180, y: 512, s: 1.15, tunic: '#5b7fa6', hair: '#2a1a0c', beard: 1 }) + P({ x: 250, y: 514, s: 1.15, tunic: '#6a7a3a', hair: '#3b2414', beard: 1 }) + joshua(820, 512, 1.25),
      quiz: { memory: 1, q: { en: '“See, I have delivered Jericho into your ____.”', it: '«Vedi, io do in tua ____ Gerico».' }, o: [{ en: 'hands', it: 'mano' }, { en: 'tents', it: 'tenda' }, { en: 'homes', it: 'casa' }], a: 0 } }
  ],
  notes: {
    en: `<p><b>Rahab.</b> The Bible calls Rahab a prostitute (Joshua 2:1; 6:25), and the game keeps the verse as written. She is honoured later in the Bible for her faith (Hebrews 11:31) and is named in the family line of Jesus (Matthew 1:5). Older children may ask about the word; it can lead to a good conversation about God’s grace.</p>
<p><b>Rahab’s house.</b> Her house was built into the city wall (2:15). The text doesn’t say whether her part of the wall stayed standing, only that the spies brought her family out safely (6:22–23). The game shows her window still standing with the scarlet cord.</p>
<p><b>Trumpets.</b> The NIV says “trumpets of rams’ horns” (shofars); the Nuova Riveduta says “trombe squillanti”. The game draws rams’ horns.</p>
<p><b>What the game doesn’t show.</b> Joshua 6:21 says the city and everything in it was destroyed. The game ends with the walls falling and Rahab’s family saved, and leaves that verse for you to read and discuss with older children.</p>`,
    it: `<p><b>Raab.</b> La Bibbia chiama Raab una prostituta (Giosuè 2:1; 6:25), e il gioco riporta il versetto così com’è. Più avanti la Bibbia la onora per la sua fede (Ebrei 11:31) e la nomina nella genealogia di Gesù (Matteo 1:5). I bambini più grandi potrebbero chiedere il significato della parola; può essere l’occasione per parlare della grazia di Dio.</p>
<p><b>La casa di Raab.</b> La sua casa era costruita sulle mura della città (2:15). Il testo non dice se quella parte delle mura rimase in piedi, ma solo che gli esploratori fecero uscire sana e salva la sua famiglia (6:22-23). Il gioco mostra la sua finestra ancora in piedi con la cordicella scarlatta.</p>
<p><b>Le trombe.</b> La NIV dice «trombe di corno di montone» (shofar); la Nuova Riveduta dice «trombe squillanti». Il gioco disegna corni di montone.</p>
<p><b>Cosa il gioco non mostra.</b> Giosuè 6:21 dice che la città e tutto ciò che conteneva furono distrutti. Il gioco termina con le mura che crollano e la famiglia di Raab salvata, e lascia a voi la lettura di quel versetto con i bambini più grandi.</p>`
  },
  living: {
    title: { en: 'Seven Laps Around a Hard Puzzle', it: 'Sette giri intorno a un problema difficile' },
    verse: { en: 'Joshua 6:2–4, 10', it: 'Giosuè 6:2-4, 10' },
    story: {
      en: 'Sam stared at his tricky division homework and felt like a brick wall stood right in front of his brain. After two mistakes he groaned and wanted to slam the notebook shut! Dad sat down and reminded him of Joshua 6:3–4: God didn’t ask Israel to bash down Jericho’s thick walls on day one, only to obey cheerfully one quiet lap at a time. Sam asked God for patience, stopped grumbling, and practiced one neat problem every afternoon. By Friday the “wall” tumbled down, proving that steady obedience and trust in God beat quitting every time!',
      it: 'Samuele fissava i compiti di matematica e sentiva un muro di mattoni davanti alla testa. Dopo due errori sbuffò e voleva chiudere il quaderno! Papà si sedette accanto e gli ricordò Giosuè 6:3-4: Dio non chiese a Israele di abbattere subito le mura di Gerico a spallate, ma di ubbidire con pazienza un giro silenzioso alla volta. Samuele chiese pazienza a Dio, smise di lamentarsi e fece un esercizio ordinato ogni pomeriggio. Venerdì quel «muro» crollò, dimostrando che l’ubbidienza costante e la fiducia in Dio vincono sempre la fretta e la voglia di arrendersi!'
    },
    tryIt: {
      en: 'Keep going faithfully on a tough chore or school task today without complaining, trusting God one step at a time.',
      it: 'Continua con impegno e senza lamentarti un compito difficile o un aiuto in casa, fidandoti di Dio un passo alla volta.'
    }
  }
});
}
