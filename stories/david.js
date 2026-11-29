/* David and Goliath — 1 Samuel 17 */
{
const B = window.BA, P = B.person;
const DSKIN = '#d99c6c';
const david = (x, y, s, o = {}) => P({ x, y, s, skin: DSKIN, tunic: '#efe2b8', hair: '#8a3f1f',
  under: o.noStaff ? '' : '<path d="M-24 -112 L-23 2" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/><path d="M-24 -112 q-10 -2 -9 -12" stroke="#7a5230" stroke-width="4" fill="none" stroke-linecap="round"/>',
  armL: o.armL, armR: o.armR,
  over: '<path d="M-12 -71 L17 -41" stroke="#6b4423" stroke-width="2.5"/><path d="M9 -45 h17 v12 q-8.5 7 -17 0z" fill="#8b5a2b"/>' + (o.over || '') });
const goliath = (x, y, s) => P({ x, y, s, skin: '#b57a4c', tunic: 'url(#scales)', hair: '#1e1408', beard: 1,
  under: '<path d="M-28 -24 L22 -104" stroke="#b8792b" stroke-width="3.5" stroke-linecap="round"/>',
  armR: 'M12 -66 Q24 -54 25 -40',
  over: `<circle class="back" cy="-86" r="13.6" fill="#1e1408"/><path d="M-15 -89 Q-15 -108 0 -108 Q15 -108 15 -89 Z" fill="#c08236"/><rect x="-16" y="-91" width="32" height="4" rx="1" fill="#8f5a1c"/><path d="M-1 -108 v-6" stroke="#8f5a1c" stroke-width="3"/>
  <rect x="-12" y="-31" width="9" height="25" rx="3" fill="#c08236"/><rect x="3" y="-31" width="9" height="25" rx="3" fill="#c08236"/>
  <path d="M26 -132 L26 4" stroke="#5e3d1d" stroke-width="5" stroke-linecap="round"/><path d="M26 -150 l-5 18 h10z" fill="#6f7378"/>` });
const bearer = (x, y, s) => P({ x, y, s, tunic: '#9b3b2a', hair: '#2a1a0c', beard: 1,
  over: '<rect x="-30" y="-82" width="30" height="64" rx="7" fill="#8f5a1c" stroke="#5e3a10" stroke-width="3"/><circle cx="-15" cy="-50" r="5" fill="#c08236"/>' });
function army(p0, p1, p2, color, off, n = 9) {
  let s = '';
  for (let i = 0; i < n; i++) { const [x, y] = B.bez(p0, p1, p2, (i + 1 + off) / (n + 1)); s += `<use href="#sold" x="${x.toFixed(1)}" y="${(y + 4 + off * 16).toFixed(1)}" style="color:${color}"/>`; }
  return s;
}
const ISR = () => army([0,320],[195,210],[400,330],'#2f5d9a',0) + army([0,320],[195,210],[400,330],'#3d6fb0',.5,8);
const PHI = () => army([560,330],[770,200],[960,300],'#a3402c',0) + army([560,330],[770,200],[960,300],'#b8533a',.5,8);
const SKY = B.SKY(), FLOOR = B.FLOOR, HILLS = B.HILLS;

/* sling mini-game */
const DX = 230, DY = 480, DS = 1.3, FORE = [760, 488 - 90 * 2.2];
const inWin = (sl, a) => a >= sl.lo && a <= sl.hi;

B.register({
  id: 'david',
  title: { en: 'David and Goliath', it: 'Davide e Goliat' },
  ref: { en: '1 Samuel 17', it: '1 Samuele 17' },
  book: { en: '1 Samuel ', it: '1 Samuele ' },
  defs: `<defs><pattern id="scales" width="7" height="6" patternUnits="userSpaceOnUse"><rect width="7" height="6" fill="#9c6424"/><path d="M0 0Q3.5 7 7 0" fill="#cf9442" stroke="#6e4413" stroke-width=".7"/></pattern>
<pattern id="mail" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#8e959c"/><circle cx="3" cy="3" r="2" fill="none" stroke="#5f666d"/></pattern>
<g id="sold"><path d="M6 -46 L6 2" stroke="#5a3a1e" stroke-width="2"/><path d="M5 -50 l1 -6 l1 6z" fill="#777"/><path d="M-6 -2 L-5 -26 L5 -26 L6 -2Z" fill="currentColor"/><circle cy="-31" r="5.5" fill="#c48a5a"/><path d="M-5.6 -32 Q0 -41 5.6 -32Z" fill="#6f4a22"/></g></defs>`,
  V: {
    v4: { r: '17:4', en: 'A champion named Goliath, who was from Gath, came out of the Philistine camp. His height was six cubits and a span.', it: 'Dall’accampamento dei Filistei uscì un campione di nome Goliat, di Gat, alto sei cubiti e un palmo.' },
    v37: { r: '17:37', en: '“The LORD who rescued me from the paw of the lion and the paw of the bear will rescue me from the hand of this Philistine.” Saul said to David, “Go, and the LORD be with you.”', it: '«Il Signore, che mi liberò dalla zampa del leone e dalla zampa dell’orso, mi libererà anche dalla mano di questo Filisteo». Saul disse a Davide: «Va’, e il Signore sia con te».' },
    v40: { r: '17:40', en: 'Then he took his staff in his hand, chose five smooth stones from the stream, put them in the pouch of his shepherd’s bag and, with his sling in his hand, approached the Philistine.', it: 'Poi prese in mano il suo bastone, si scelse nel torrente cinque pietre ben lisce, le pose nella sacchetta da pastore che gli serviva da bisaccia, e con la fionda in mano si diresse verso il Filisteo.' },
    v45: { r: '17:45', en: 'David said to the Philistine, “You come against me with sword and spear and javelin, but I come against you in the name of the LORD Almighty, the God of the armies of Israel, whom you have defied.”', it: 'Allora Davide rispose al Filisteo: «Tu vieni verso di me con la spada, con la lancia e con il giavellotto; ma io vengo verso di te nel nome del Signore degli eserciti, del Dio delle schiere d’Israele che tu hai insultate».' },
    v49: { r: '17:49', en: 'Reaching into his bag and taking out a stone, he slung it and struck the Philistine on the forehead. The stone sank into his forehead, and he fell face down on the ground.', it: 'Mise la mano nella sacchetta, prese una pietra, la lanciò con la fionda e colpì il Filisteo in fronte; la pietra gli si conficcò nella fronte ed egli cadde con la faccia a terra.' },
    v50: { r: '17:50', en: 'So David triumphed over the Philistine with a sling and a stone; without a sword in his hand he struck down the Philistine and killed him.', it: 'Così Davide, con una fionda e una pietra, vinse il Filisteo; lo colpì e lo uccise, senza avere spada in mano.' }
  },
  scenes: [
    { key: 'valley', v: ['v4'],
      t: { en: 'The giant in the valley', it: 'Il gigante nella valle' },
      n: { en: 'The Israelites camped on one hill and the Philistines on another, with the Valley of Elah between them (1 Samuel 17:1–3). For forty days, morning and evening, a giant came out to shout at Israel (17:16). He wore a bronze helmet, a coat of bronze scale armor and bronze guards on his legs, and a man walked ahead of him carrying his shield (17:5–7). Six cubits and a span is about 3 metres: nearly twice as tall as a grown-up!',
           it: 'Gli Israeliti erano accampati su un monte e i Filistei su un altro, con la valle di Ela in mezzo (1 Samuele 17:1-3). Per quaranta giorni, mattina e sera, un gigante usciva a sfidare Israele (17:16). Aveva un elmo di bronzo, una corazza a scaglie di bronzo e gambiere di bronzo, e un uomo camminava davanti a lui portando il suo scudo (17:5-7). Sei cubiti e un palmo sono circa 3 metri: quasi il doppio di un adulto!' },
      art: () => SKY + HILLS + ISR() + PHI() + FLOOR + `<g class="bob">${bearer(520, 458, 1)}${goliath(585, 462, 1.55)}</g>`,
      quiz: { q: { en: 'Where was Goliath from?', it: 'Da dove veniva Goliat?' }, o: [{ en: 'Gath', it: 'Gat' }, { en: 'Jerusalem', it: 'Gerusalemme' }, { en: 'Egypt', it: 'Egitto' }], a: 0 } },

    { key: 'bread', task: 1, v: [],
      t: { en: 'Bread for the brothers', it: 'Pane per i fratelli' },
      n: { en: 'David was the youngest of Jesse’s eight sons, and he looked after his father’s sheep in Bethlehem (17:12–15). One day Jesse sent him to the camp with roasted grain and ten loaves of bread for his brothers (17:17). David left the sheep with someone to look after them and set off early in the morning (17:20).',
           it: 'Davide era il più giovane degli otto figli di Isai e pascolava le pecore di suo padre a Betlemme (17:12-15). Un giorno Isai lo mandò all’accampamento con del grano arrostito e dieci pani per i suoi fratelli (17:17). Davide lasciò le pecore a un guardiano e partì di buon mattino (17:20).' },
      art: (d, a) => { a.data.walk = d ? 4 : 0; return SKY + `<path d="M0 360 Q480 300 960 350 L960 540 L0 540Z" fill="url(#hA)"/>` + B.tent(720,420,'#eadfc4') + B.tent(812,410,'#d9c79f') + B.tent(890,428,'#e6d6b2') +
        `<use href="#sold" x="770" y="436" style="color:#2f5d9a"/><use href="#sold" x="850" y="440" style="color:#3d6fb0"/>` + FLOOR +
        `<use href="#sheep" x="60" y="430"/><use href="#sheep" x="120" y="446"/><use href="#sheep" x="30" y="458"/>` +
        `<g id="dw" style="transition:transform .7s ease;transform:translateX(${a.data.walk * 140}px)"><g data-act="walk" tabindex="0" role="button" aria-label="David">${d ? '' : '<circle class="ring" cx="130" cy="420" r="70" fill="none" stroke="#fff" stroke-width="4"/>'}<rect x="80" y="320" width="110" height="180" fill="transparent"/>` +
        david(130, 490, 1.3, { armL: 'M-12 -66 Q-18 -54 -8 -46', armR: 'M12 -66 Q18 -54 8 -46', over: '<ellipse cy="-44" rx="17" ry="7" fill="#a86d2e"/><circle cx="-8" cy="-50" r="5" fill="#e0a75a"/><circle cx="1" cy="-52" r="5" fill="#e6b066"/><circle cx="9" cy="-50" r="5" fill="#e0a75a"/>' }) + `</g></g>`; },
      act: (el, a) => { if (a.st.done) return; a.data.walk++; a.$('#dw').style.transform = `translateX(${a.data.walk * 140}px)`; el.querySelector('.ring')?.remove();
        a.sfx('step'); a.fx('dust', 130 + a.data.walk * 140, 488);
        if (a.data.walk >= 4) a.done({ en: 'David reached the camp!', it: 'Davide è arrivato all’accampamento!' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap David to take a step', it: 'Tocca Davide per fare un passo' })}</span><span class="slots">${[0,1,2,3].map((i) => `<i class="${i < a.data.walk ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'Who sent David to the camp?', it: 'Chi mandò Davide all’accampamento?' }, o: [{ en: 'King Saul', it: 'Il re Saul' }, { en: 'His father Jesse', it: 'Suo padre Isai' }, { en: 'The prophet Samuel', it: 'Il profeta Samuele' }], a: 1 } },

    { key: 'saul', task: 1, v: ['v37'],
      t: { en: 'Saul’s armor', it: 'L’armatura di Saul' },
      n: { en: 'Everyone was afraid of Goliath, but David told King Saul he would fight him. While guarding his sheep, God had already rescued him from a lion and a bear (17:32–36). Saul dressed David in his own armor, but David wasn’t used to it, so he took it off (17:38–39). Tap each piece of armor to take it off!',
           it: 'Tutti avevano paura di Goliat, ma Davide disse al re Saul che lo avrebbe affrontato. Mentre custodiva le pecore, Dio lo aveva già liberato da un leone e da un orso (17:32-36). Saul gli fece indossare la sua armatura, ma Davide non ci era abituato e se la tolse (17:38-39). Tocca ogni pezzo dell’armatura per toglierlo!' },
      art: (d, a) => { a.data.armor = 0; const piece = (label, inner) => `<g class="piece" data-act="piece" tabindex="0" role="button" aria-label="${label}"><g transform="translate(340 492) scale(1.75)">${inner}</g></g>`;
        return SKY + `<path d="M0 370 Q480 320 960 370 L960 540 L0 540Z" fill="url(#hA)"/><path d="M520 470 L700 250 L880 470Z" fill="#e6d6b2"/><path d="M700 250 L660 470 L740 470Z" fill="#3a2a1a" opacity=".5"/>` + FLOOR +
        P({ x: 660, y: 486, s: 1.55, tunic: '#7d2a2a', hair: '#2e1d10', beard: 1, over: '<path d="M-11 -99 L-11 -109 L-5 -103 L0 -111 L5 -103 L11 -109 L11 -99Z" fill="#e0b23c"/><path d="M-20 -30 Q-24 -60 -14 -72 L-10 -72 Q-16 -50 -12 -30Z" fill="#5c1d1d"/>' }) +
        david(340, 492, 1.75, { noStaff: 1 }) + (d ? '' :
        piece('coat', '<path d="M-19 -26 Q-24 -60 -13 -74 L13 -74 Q24 -60 19 -26Z" fill="url(#mail)" stroke="#5f666d" stroke-width="1.5"/>') +
        piece('sword', '<path d="M18 -50 L32 -6" stroke="#4b3a2a" stroke-width="7" stroke-linecap="round"/><path d="M12 -55 L24 -45" stroke="#d4ad45" stroke-width="5" stroke-linecap="round"/><rect x="0" y="-60" width="50" height="60" fill="transparent"/>') +
        piece('helmet', '<path d="M-16 -88 Q-16 -110 0 -110 Q16 -110 16 -88Z" fill="#b8792b" stroke="#7a4c15" stroke-width="1.5"/><path d="M-16 -88 h32" stroke="#7a4c15" stroke-width="3"/>')); },
      act: (el, a) => { if (a.st.done || el.dataset.act !== 'piece') return; el.classList.add('off'); el.blur(); a.data.armor++;
        a.sfx('whoosh'); a.fx('sparkle', 340, 390);
        if (a.data.armor >= 3) a.done({ en: 'David is ready: no armor, just his staff, his sling and his trust in God.', it: 'Davide è pronto: niente armatura, solo il bastone, la fionda e la fiducia in Dio.' }); else a.renderTask(); },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Armor taken off', it: 'Pezzi di armatura tolti' })}</span><span class="slots">${[0,1,2].map((i) => `<i class="${i < a.data.armor ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'Which animals had David fought to protect his sheep?', it: 'Quali animali aveva affrontato Davide per proteggere le pecore?' }, o: [{ en: 'A wolf and a fox', it: 'Un lupo e una volpe' }, { en: 'A camel and a snake', it: 'Un cammello e un serpente' }, { en: 'A lion and a bear', it: 'Un leone e un orso' }], a: 2 } },

    { key: 'brook', task: 1, v: ['v40'],
      t: { en: 'Five smooth stones', it: 'Cinque pietre lisce' },
      n: { en: 'David took his shepherd’s staff and went down to the stream. Tap five smooth stones to put in his shepherd’s bag. Leave the rough ones!',
           it: 'Davide prese il suo bastone da pastore e scese al torrente. Tocca cinque pietre lisce da mettere nella sacchetta. Lascia stare quelle ruvide!' },
      art: (d, a) => { a.data.stones = d ? 5 : 0;
        return SKY + `<path d="M0 300 Q300 250 560 290 T960 280 L960 540 L0 540Z" fill="url(#hB)" opacity=".9"/><path d="M0 380 Q480 340 960 380 L960 540 L0 540Z" fill="url(#fl)"/>` + B.bush(820,385,36) + B.bush(560,372,26) +
        `<path d="M0 420 Q240 396 480 425 T960 420 L960 506 Q720 486 480 510 T0 500Z" fill="url(#wa)"/><path class="shim" d="M70 452 h60 M300 476 h80 M560 458 h70 M790 482 h60 M420 494 h40" stroke="#d6efff" stroke-width="3" stroke-linecap="round" opacity=".75"/>` +
        `<path d="M0 506 Q480 500 960 506 L960 540 L0 540Z" fill="#c9955a"/>` + david(110, 402, 1.25) + (d ? '' :
        [[250,452,1],[320,474,0],[392,446,1],[465,480,1],[540,452,0],[610,472,1],[682,447,1],[752,476,0],[822,452,1],[888,480,1],[300,496,0]].map(([x, y, k]) => k ?
        `<g class="stone" data-act="stone" data-k="1" tabindex="0" role="button" aria-label="smooth stone"><ellipse cx="${x}" cy="${y}" rx="22" ry="13" fill="#a8a296" stroke="#6f6a61" stroke-width="2"/><ellipse cx="${x-6}" cy="${y-4}" rx="7" ry="3" fill="#fff" opacity=".5"/></g>` :
        `<g class="stone" data-act="stone" data-k="0" tabindex="0" role="button" aria-label="rough stone"><path d="M${x-22} ${y+7} L${x-14} ${y-11} L${x-4} ${y-5} L${x+5} ${y-15} L${x+20} ${y-5} L${x+15} ${y+10} L${x-7} ${y+13}Z" fill="#877b6a" stroke="#5a5045" stroke-width="2"/></g>`).join('')); },
      act: (el, a) => { if (a.st.done || el.classList.contains('taken')) return;
        if (el.dataset.k === '1') { el.classList.add('taken'); a.data.stones++; a.sfx('splash'); a.fx('splash', el); if (a.data.stones >= 5) a.done({ en: 'Five smooth stones, just like the Bible says!', it: 'Cinque pietre lisce, proprio come dice la Bibbia!' }); else a.renderTask(); }
        else { el.classList.remove('no'); void el.getBBox(); el.classList.add('no'); a.sfx('oops'); a.toast(a.T({ en: 'That one is rough. David chose smooth stones!', it: 'Questa è ruvida. Davide scelse pietre lisce!' })); } },
      taskHTML: (a) => `<span>${a.T({ en: 'Smooth stones in the bag', it: 'Pietre lisce nella sacchetta' })}</span><span class="slots">${[0,1,2,3,4].map((i) => `<i class="${i < a.data.stones ? 'on' : ''}"></i>`).join('')}</span>`,
      quiz: { q: { en: 'How many stones did David choose?', it: 'Quante pietre scelse Davide?' }, o: [{ en: 'Three', it: 'Tre' }, { en: 'Five', it: 'Cinque' }, { en: 'Seven', it: 'Sette' }], a: 1 } },

    { key: 'face', v: ['v45'],
      t: { en: 'In the name of the Lord', it: 'Nel nome del Signore' },
      n: { en: 'Goliath came closer, with his shield bearer in front of him. When he saw that David was only a young man, he looked down on him and cursed him (17:41–44). Read what David answered:',
           it: 'Goliat si avvicinò, con il suo scudiero davanti. Quando vide che Davide era solo un ragazzo, lo disprezzò e lo maledisse (17:41-44). Leggi che cosa rispose Davide:' },
      art: () => SKY + HILLS + ISR() + PHI() + FLOOR + david(250, 488, 1.3) + `<g class="bob">${bearer(610, 484, 1.25)}${goliath(730, 488, 2.2)}</g>`,
      quiz: { q: { en: 'In whose name did David go to fight?', it: 'Nel nome di chi andò a combattere Davide?' }, o: [{ en: 'His own name', it: 'Nel suo nome' }, { en: 'The name of the LORD Almighty', it: 'Nel nome del Signore degli eserciti' }, { en: 'King Saul’s name', it: 'Nel nome del re Saul' }], a: 1 } },

    { key: 'sling', task: 1, v: ['v49'], vDone: ['v50'],
      t: { en: 'A sling and a stone', it: 'Una fionda e una pietra' },
      n: { en: 'As Goliath moved closer, David ran quickly toward the battle line to meet him (17:48).', it: 'Mentre Goliat si avvicinava, Davide corse rapidamente verso la linea di battaglia incontro al Filisteo (17:48).' },
      nDone: { en: 'When the Philistines saw that their hero was dead, they turned and ran (1 Samuel 17:51).', it: 'Quando i Filistei videro che il loro campione era morto, fuggirono (1 Samuele 17:51).' },
      art: (d) => SKY + HILLS + ISR() + `<g id="phil" class="${d ? 'fled' : ''}">${PHI()}</g>` + FLOOR +
        david(DX, DY, DS, { armR: 'M0 0', over: `<g id="slg"><path d="M12 -66 L34 -66" stroke="${DSKIN}" stroke-width="6" stroke-linecap="round"/><path d="M34 -66 L62 -66" stroke="#6b4423" stroke-width="2"/><circle id="slS" cx="64" cy="-66" r="5.5" fill="#a8a296"${d ? ' opacity="0"' : ''}/></g>` }) +
        `<g id="bea" class="${d ? 'fled' : ''}">${bearer(650, 484, 1.25)}</g><g id="gol" class="${d ? 'fallen' : ''}">${goliath(760, 488, 2.2)}</g>`,
      start: (a) => {
        const sl = a.data.sl = { a: 0, speed: 230, lo: 250, hi: 345, fly: false };
        const g = a.$('#slg'), s = a.$('#slS'); let last = performance.now();
        a.loop((n) => { const dt = Math.min((n - last) / 1000, .05); last = n;
          if (!sl.fly && !a.st.done) { sl.a = (sl.a + dt * sl.speed) % 360; g.setAttribute('transform', `rotate(${sl.a.toFixed(1)} 12 -66)`);
            const on = inWin(sl, sl.a); s.setAttribute('fill', on ? '#ffd34d' : '#a8a296'); if (on) s.setAttribute('filter', 'url(#glow)'); else s.removeAttribute('filter'); } });
      },
      act: (el, a) => {
        const sl = a.data.sl; if (el.dataset.act !== 'let' || !sl || sl.fly || a.st.done) return;
        const hit = inWin(sl, sl.a), r = sl.a * Math.PI / 180; sl.fly = true; a.sfx('whoosh');
        const p0 = [DX + DS * (12 + 52 * Math.cos(r)), DY + DS * (-66 + 52 * Math.sin(r))], p1 = hit ? FORE : [840 + Math.random() * 80, 110];
        a.$('#slS').setAttribute('opacity', '0');
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '7'); c.setAttribute('fill', '#a8a296'); c.setAttribute('stroke', '#6f6a61'); c.setAttribute('stroke-width', '2'); a.svg.appendChild(c);
        const t0 = performance.now();
        const fly = (n) => { if (!a.still()) return; const k = Math.min((n - t0) / 520, 1);
          c.setAttribute('cx', p0[0] + (p1[0] - p0[0]) * k); c.setAttribute('cy', p0[1] + (p1[1] - p0[1]) * k - 70 * Math.sin(Math.PI * k));
          if (k < 1) return requestAnimationFrame(fly);
          c.remove();
          if (hit) { a.$('#gol').classList.add('fall'); a.$('#bea').classList.add('flee'); a.$('#phil').classList.add('flee');
            a.sfx('crumble'); a.fx('sparkle', FORE[0], FORE[1]); a.fx('shake'); setTimeout(() => { if (a.still()) a.fx('dust', 740, 480); }, 700);
            a.toast(a.T({ en: 'The stone hit Goliath on the forehead!', it: 'La pietra ha colpito Goliat in fronte!' }), 1);
            setTimeout(() => { if (a.still()) a.done(); }, 1600); }
          else { sl.fly = false; a.sfx('oops'); a.$('#slS').setAttribute('opacity', '1'); sl.lo = Math.max(185, sl.lo - 25); sl.speed = Math.max(170, sl.speed - 20); a.toast(a.T({ en: 'Missed! Wait for the glow and try again.', it: 'Mancato! Aspetta che si illumini e riprova.' })); } };
        requestAnimationFrame(fly);
      },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="let">${a.T({ en: 'Let go!', it: 'Lancia!' })}</button><span>${a.T({ en: 'Watch the stone. When it glows, tap “Let go!”', it: 'Guarda la pietra. Quando si illumina, tocca «Lancia!»' })}</span>`,
      quiz: { q: { en: 'Where did the stone hit Goliath?', it: 'Dove colpì Goliat la pietra?' }, o: [{ en: 'On his shield', it: 'Sullo scudo' }, { en: 'On his foot', it: 'Sul piede' }, { en: 'On his forehead', it: 'In fronte' }], a: 2 } },

    { key: 'end', v: ['v45'],
      t: { en: 'God gave the victory', it: 'Dio diede la vittoria' },
      n: { en: 'David didn’t win because of armor or a sword. He trusted the LORD (1 Samuel 17:45–47).', it: 'Davide non vinse grazie a un’armatura o a una spada, ma perché si fidava del Signore (1 Samuele 17:45-47).' },
      art: () => B.SKY() + `<g class="rays" opacity=".45">${Array.from({ length: 12 }, (_, i) => `<path d="M480 300 L${480 + 520 * Math.cos(i * Math.PI / 6 - .12)} ${300 + 520 * Math.sin(i * Math.PI / 6 - .12)} L${480 + 520 * Math.cos(i * Math.PI / 6 + .12)} ${300 + 520 * Math.sin(i * Math.PI / 6 + .12)}Z" fill="#fff1bf"/>`).join('')}</g>` +
        `<path d="M0 400 Q480 340 960 400 L960 540 L0 540Z" fill="url(#fl)"/>` + B.bush(120, 470, 40) + B.bush(860, 468, 44) +
        `<use href="#sheep" x="300" y="470"/><use href="#sheep" x="360" y="500"/><use href="#sheep" x="640" y="480"/><use href="#sheep" x="700" y="505"/><use href="#sheep" x="250" y="510"/>` +
        `<g class="bob">${david(480, 480, 1.6, { armR: 'M12 -66 Q24 -80 26 -100' })}</g>`,
      quiz: { memory: 1, q: { en: '“…but I come against you in the name of the ____ Almighty.”', it: '«…ma io vengo verso di te nel nome del ____ degli eserciti».' }, o: [{ en: 'King', it: 're' }, { en: 'LORD', it: 'Signore' }, { en: 'army', it: 'popolo' }], a: 1 } }
  ],
  notes: {
    en: `<p><b>Goliath’s height.</b> The Hebrew text the NIV follows says six cubits and a span, roughly 2.9 m (about 9 ft 9 in). Cubits varied, so this is approximate. Some ancient manuscripts, including the Dead Sea Scrolls and the Greek Septuagint, say four cubits and a span, roughly 2 m. The game follows the NIV main text.</p>
<p><b>What the game doesn’t show.</b> 1 Samuel 17:51 says David took Goliath’s sword and cut off his head. The game shows Goliath falling face down (17:49) and the Philistines running away, and leaves verse 51 for you to read with older children if you choose.</p>
<p><b>Details kept from the text.</b> Five smooth stones, the shepherd’s bag and staff (17:40); Saul’s helmet, coat of armor and sword taken off (17:38–39); Goliath’s bronze helmet, scale armor, bronze leg guards, the javelin on his back and the shield bearer walking ahead of him (17:5–7, 41); David’s ruddy, healthy look (17:42).</p>`,
    it: `<p><b>L’altezza di Goliat.</b> Il testo ebraico seguito dalla NIV e dalla Nuova Riveduta dice sei cubiti e un palmo, circa 2,9 m. Il cubito variava, quindi è un valore approssimativo. Alcuni manoscritti antichi, tra cui i Rotoli del Mar Morto e la Settanta greca, dicono quattro cubiti e un palmo, circa 2 m. Il gioco segue il testo principale.</p>
<p><b>Cosa il gioco non mostra.</b> 1 Samuele 17:51 dice che Davide prese la spada di Goliat e gli tagliò la testa. Il gioco mostra Goliat che cade con la faccia a terra (17:49) e i Filistei che fuggono, e lascia a voi la scelta di leggere il versetto 51 con i bambini più grandi.</p>
<p><b>Dettagli fedeli al testo.</b> Cinque pietre lisce, la sacchetta e il bastone (17:40); l’elmo, la corazza e la spada di Saul tolti (17:38-39); l’elmo di bronzo di Goliat, la corazza a scaglie, le gambiere di bronzo, il giavellotto sulle spalle e lo scudiero davanti a lui (17:5-7, 41); l’aspetto fulvo e sano di Davide (17:42).</p>`
  },
  living: {
    title: { en: 'Small Eli on the Playground', it: 'Il piccolo Elia in cortile' },
    verse: { en: '1 Samuel 17:37, 45', it: '1 Samuele 17:37, 45' },
    story: {
      en: 'Eli was the shortest kid in his class, so when an older boy started snatching hats and teasing a shy first-grader near the swings, Eli’s heart thumped like a drum. He didn’t have giant muscles or a booming voice—just like shepherd-boy David stepping toward Goliath without heavy armor. Remembering 1 Samuel 17:45, Eli prayed silently and walked over in the strength of the Lord: “Hey, stop! Let’s all play tag together fairly.” Surprised by Eli’s calm kindness, the older boy handed back the hat. God doesn’t wait until you’re tall to use you—true courage comes from knowing God stands beside you!',
      it: 'Elia era il bambino più basso della classe, così quando un ragazzo più grande cominciò a prendere in giro un piccolo di prima vicino alle altalene, il cuore di Elia batteva forte come un tamburo. Non aveva grandi muscoli né una voce tonante, proprio come il pastore Davide davanti a Goliat senza armatura. Ricordando 1 Samuele 17:45, Elia pregò in silenzio e si avvicinò con il coraggio del Signore: «Ehi, basta! Venite a giocare a acchiapparella con noi senza prepotenze». Sorpreso dalla sua calma, il ragazzo più grande restituì il berretto. Dio non aspetta che tu diventi grande per usarti: il vero coraggio nasce dal sapere che Dio è con te!'
    },
    tryIt: {
      en: 'Stand up kindly for someone smaller or left out today, knowing God gives strength to the small.',
      it: 'Difendi con gentilezza qualcuno più piccolo o lasciato solo oggi, sapendo che Dio dà forza anche ai più piccoli.'
    }
  }
});
}
