/* Moses and the Burning Bush — Exodus 3–4 */
{
const B = window.BA, P = B.person;

const moses = (x, y, s, o = {}) => P({
  x, y, s, tunic: '#8c6a43', hair: '#3b2414', beard: 1, robe: 1, skin: '#c48654',
  over: (o.staff === false ? '' : '<path d="M22 -4 L26 -104" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>') + (o.over || ''),
  ...o
});

const BUSH = (cx, cy, fire = 1) => `<g transform="translate(${cx} ${cy})">
  <ellipse cx="-24" cy="-16" rx="34" ry="26" fill="#546b2f"/>
  <ellipse cx="26" cy="-18" rx="36" ry="28" fill="#495f27"/>
  <ellipse cx="0" cy="-32" rx="44" ry="34" fill="#637d37"/>
  <path d="M-28 -8 Q-12 -30 0 -10 Q14 -32 30 -8" stroke="#3c4d1f" stroke-width="3" fill="none"/>
  ${fire ? `<g class="flicker">
    <path d="M-24 -12 Q-34 -56 -8 -78 Q-2 -44 6 -86 Q34 -54 24 -12Z" fill="#f28422" opacity=".92"/>
    <path d="M-14 -12 Q-18 -46 -2 -64 Q4 -36 10 -68 Q22 -44 14 -12Z" fill="#ffd86a" opacity=".95"/>
    <path d="M-6 -14 Q0 -42 6 -14Z" fill="#fffbe6"/>
  </g>` : ''}
</g>`;

const DESERT = (sky = {}) => B.SKY(sky) +
  `<path d="M0 320 Q160 220 340 315 L520 265 L740 210 Q850 260 960 295 L960 540 L0 540Z" fill="url(#hA)"/>` +
  `<path d="M0 398 Q320 360 660 398 T960 392 V540 H0Z" fill="url(#fl)"/>` +
  B.bush(95, 488, 28) + B.bush(880, 502, 30);

B.register({
  id: 'bush',
  title: { en: 'Moses and the Burning Bush', it: 'Mosè e il roveto ardente' },
  ref: { en: 'Exodus 3–4', it: 'Esodo 3-4' },
  book: { en: 'Exodus ', it: 'Esodo ' },
  cover: 1,
  V: {
    e32: { r: '3:2', en: 'There the angel of the LORD appeared to him in flames of fire from within a bush. Moses saw that though the bush was on fire it did not burn up.', it: 'L’angelo del SIGNORE gli apparve in una fiamma di fuoco, in mezzo a un pruno. Mosè guardò, ed ecco il pruno era tutto in fiamme, ma non si consumava.' },
    e35: { r: '3:5', en: '“Do not come any closer,” God said. “Take off your sandals, for the place where you are standing is holy ground.”', it: 'Dio disse: «Non ti avvicinare qua; togliti i calzari dai piedi, perché il luogo sul quale stai è suolo sacro».' },
    e312: { r: '3:12', en: 'And God said, “I will be with you. And this will be the sign to you that it is I who have sent you: When you have brought the people out of Egypt, you will worship God on this mountain.”', it: 'E Dio disse: «Va’, perché io sarò con te. Questo sarà il segno che sono io che ti ho mandato: quando avrai fatto uscire il popolo dall’Egitto, voi servirete Dio su questo monte».' },
    e314: { r: '3:14', en: 'God said to Moses, “I AM WHO I AM. This is what you are to say to the Israelites: ‘I AM has sent me to you.’”', it: 'Dio disse a Mosè: «Io sono colui che sono». Poi disse: «Dirai così ai figli d’Israele: “L’IO SONO mi ha mandato da voi”».' },
    e44: { r: '4:4', en: 'Then the LORD said to him, “Reach out your hand and take it by the tail.” So Moses reached out and took hold of the snake and it turned back into a staff in his hand.', it: 'Allora il SIGNORE disse a Mosè: «Stendi la mano e prendilo per la coda». Egli stese la mano, lo prese, ed esso ridivenne un bastone nella sua mano.' }
  },
  scenes: [
    { key: 'flock',
      t: { en: 'Tending the flock at Horeb', it: 'Al pascolo vicino all’Oreb' },
      n: { en: 'Moses had lived in Midian for many years, caring for the flock of his father-in-law Jethro. One day he led the sheep to the far side of the wilderness and came to Horeb, the mountain of God (Exodus 3:1).',
           it: 'Mosè viveva a Madian da molti anni, badando al gregge di suo suocero Ietro. Un giorno condusse le pecore oltre il deserto e giunse all’Oreb, il monte di Dio (Esodo 3:1).' },
      art: () => DESERT() +
        `<use href="#sheep" x="150" y="458"/><use href="#sheep" x="225" y="476"/><use href="#sheep" x="305" y="462"/>` +
        `<g class="bob">${moses(430, 472, 1.3)}</g>` +
        BUSH(720, 448, 0),
      quiz: {
        q: { en: 'Whose flock was Moses taking care of?', it: 'Di chi era il gregge che Mosè pascolava?' },
        o: [
          { en: 'Jethro, his father-in-law', it: 'Ietro, suo suocero' },
          { en: 'King Saul', it: 'Il re Saul' },
          { en: 'Goliath', it: 'Golia' }
        ],
        a: 0
      }
    },

    { key: 'flame', task: 1, v: ['e32'], redrawOnDone: 1,
      t: { en: 'A bush on fire', it: 'Un pruno in fiamme' },
      n: { en: 'Suddenly Moses noticed something amazing: a bush was blazing with fire, yet the branches did not turn to ash! Tap the burning bush to look closer.',
           it: 'All’improvviso Mosè vide qualcosa di straordinario: un pruno era tutto avvolto dalle fiamme, ma i rami non diventavano cenere! Tocca il pruno ardente per guardare più da vicino.' },
      nDone: { en: 'Moses thought, “I will go over and see this strange sight—why the bush does not burn up” (3:3).',
               it: 'Mosè disse tra sé: «Ora voglio avvicinarmi e osservare questa grande visione e vedere perché il pruno non si consuma!» (3:3).' },
      art: (d) => DESERT({ sky: 'dawn', sunX: 160, sunY: 130 }) +
        `<use href="#sheep" x="120" y="464"/><use href="#sheep" x="190" y="482"/>` +
        moses(d ? 460 : 340, 472, 1.32, { armR: 'M12 -66 Q26 -72 34 -80' }) +
        `<g data-act="bush" tabindex="0" role="button" aria-label="burning bush">
          ${d ? B.angel(700, 410, 125) : `<circle class="ring" cx="700" cy="410" r="85" fill="none" stroke="#ffd86a" stroke-width="4"/>`}
          <rect x="610" y="320" width="180" height="150" fill="transparent"/>
          ${BUSH(700, 452, 1)}
        </g>`,
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'bush') return;
        a.done({ en: 'The bush blazed with fire, yet never burned up!', it: 'Il pruno ardeva nel fuoco, ma non si consumava!' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the burning bush', it: 'Tocca il pruno ardente' })}</span>`,
      quiz: {
        q: { en: 'What was strange about the fire in the bush?', it: 'Che cosa aveva di strano il fuoco nel pruno?' },
        o: [
          { en: 'It was cold like ice', it: 'Era freddo come il ghiaccio' },
          { en: 'The bush was on fire, but did not burn up', it: 'Il pruno era in fiamme, ma non si consumava' },
          { en: 'It floated high in the clouds', it: 'Galleggiava alto fra le nuvole' }
        ],
        a: 1
      }
    },

    { key: 'sandals', ...B.steps({
        act: 'sandal', n: 2, sfx: 'step',
        label: { en: 'Tap or drag both sandals off', it: 'Tocca o trascina via entrambi i sandali' },
        guard: (el) => !el.classList.contains('off'),
        update: (a, k, el) => { el.classList.add('off'); el.blur(); },
        done: { en: 'Moses took off his sandals on holy ground!', it: 'Mosè si tolse i calzari sul suolo sacro!' }
      }),
      v: ['e35'],
      t: { en: 'Holy ground', it: 'Suolo sacro' },
      n: { en: 'When the LORD saw Moses coming to look, God called from inside the bush, “Moses! Moses!” And Moses answered, “Here I am” (3:4). Help Moses take off both sandals out of respect for God.',
           it: 'Quando il SIGNORE vide che Mosè si avvicinava per guardare, Dio lo chiamò di mezzo al pruno: «Mosè! Mosè!» Ed egli rispose: «Eccomi» (3:4). Aiuta Mosè a togliersi entrambi i calzari per rispetto verso Dio.' },
      art: (d) => DESERT({ sky: 'dawn', sunX: 160, sunY: 130 }) +
        B.angel(700, 410, 130) + BUSH(700, 452, 1) +
        moses(370, 470, 1.38) +
        [330, 405].map((sx, i) => `<g class="piece${d ? ' off' : ''}" data-act="sandal" data-drag="1" data-drop-x="200" data-drop-y="480" data-drop-r="150" tabindex="0" role="button" aria-label="sandal ${i + 1}">
          ${d ? '' : `<circle class="ring" cx="${sx}" cy="482" r="28" fill="none" stroke="#fff" stroke-width="3"/>`}
          <ellipse cx="${sx}" cy="482" rx="18" ry="8" fill="#5a3a1e" stroke="#2f1e0e" stroke-width="2"/>
          <path d="M${sx - 10} 480 q10 -6 20 0" stroke="#c99b62" stroke-width="2.5" fill="none"/>
        </g>`).join(''),
      quiz: {
        q: { en: 'Why did God tell Moses to take off his sandals?', it: 'Perché Dio disse a Mosè di togliersi i calzari?' },
        o: [
          { en: 'Because the place was holy ground', it: 'Perché quel luogo era suolo sacro' },
          { en: 'Because he was going swimming', it: 'Perché stava per nuotare' },
          { en: 'Because his sandals were too big', it: 'Perché erano troppo grandi' }
        ],
        a: 0
      }
    },

    { key: 'name', v: ['e314'],
      t: { en: '“I AM has sent me”', it: '«L’IO SONO mi ha mandato»' },
      n: { en: 'God heard the cry of his people in Egypt and told Moses, “I am sending you to Pharaoh to bring my people the Israelites out of Egypt” (3:7–10). Moses asked what God’s name was, and God gave his forever name.',
           it: 'Dio ascoltò il grido del suo popolo in Egitto e disse a Mosè: «Ti mando dal faraone perché tu faccia uscire dall’Egitto il mio popolo» (3:7-10). Mosè chiese quale fosse il nome di Dio, e Dio rivelò il suo nome eterno.' },
      art: () => DESERT({ sky: 'dawn', sunX: 160, sunY: 130 }) +
        B.angel(690, 395, 165) + BUSH(690, 452, 1) +
        B.kneel({ x: 370, y: 472, s: 1.5, tunic: '#8c6a43', hair: '#3b2414', skin: '#c48654' }),
      quiz: {
        q: { en: 'Where was God sending Moses?', it: 'Dove mandava Dio Mosè?' },
        o: [
          { en: 'Back to Egypt, to Pharaoh', it: 'In Egitto, dal faraone' },
          { en: 'To Nineveh on a ship', it: 'A Ninive su una nave' },
          { en: 'To Babylon’s palace', it: 'Al palazzo di Babilonia' }
        ],
        a: 0
      }
    },

    { key: 'staff', task: 1, v: ['e44'],
      t: { en: 'The staff and the snake', it: 'Il bastone e il serpente' },
      n: { en: 'Moses worried that people wouldn’t believe God had spoken to him (4:1). So the LORD gave him a sign with his shepherd’s staff. Tap the staff to throw it down, then tap again to pick it up!',
           it: 'Mosè temeva che il popolo non gli avrebbe creduto (4:1). Allora il SIGNORE gli diede un segno con il suo bastone da pastore. Tocca il bastone per gettarlo a terra, poi toccalo ancora per riprenderlo!' },
      art: (d, a) => {
        const k = B.k(d, a, 2);
        return DESERT() +
          BUSH(720, 448, 1) +
          moses(370, 472, 1.35, { staff: false, armR: 'M12 -66 Q28 -52 38 -42' }) +
          `<g data-act="staff" tabindex="0" role="button" aria-label="staff">
            ${d ? '' : '<circle class="ring" cx="505" cy="462" r="56" fill="none" stroke="#fff" stroke-width="3.5"/>'}
            <rect x="425" y="405" width="160" height="105" fill="transparent"/>
            <g id="stf">
              ${k === 1
                ? `<path d="M445 480 q22 -24 44 0 t44 0 t34 -12" stroke="#5b7f3a" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="568" cy="466" r="6" fill="#5b7f3a"/><circle cx="570" cy="464" r="1.5" fill="#fff"/>`
                : `<path d="${k === 0 ? 'M412 372 L428 474' : 'M412 372 L428 474'}" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/>`}
            </g>
          </g>`;
      },
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'staff') return;
        a.st.k = (a.st.k || 0) + 1;
        if (a.st.k === 1) {
          a.sfx('whoosh');
          a.fx('dust', 505, 472);
          a.$('#stf').innerHTML = `<path d="M445 480 q22 -24 44 0 t44 0 t34 -12" stroke="#5b7f3a" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="568" cy="466" r="6" fill="#5b7f3a"/><circle cx="570" cy="464" r="1.5" fill="#fff"/>`;
          a.toast(a.T({ en: 'The staff became a snake! Tap it by the tail!', it: 'Il bastone diventò un serpente! Toccalo per la coda!' }), 1);
          a.renderTask();
        } else {
          a.$('#stf').innerHTML = `<path d="M412 372 L428 474" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/>`;
          a.done({ en: 'It turned right back into a staff in his hand!', it: 'Ridivenne subito un bastone nella sua mano!' });
        }
      },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="staff">${a.T((a.st.k || 0) ? { en: 'Pick up the tail', it: 'Prendi per la coda' } : { en: 'Throw the staff', it: 'Getta il bastone' })}</button>`,
      quiz: {
        q: { en: 'What happened when Moses picked the snake up by the tail?', it: 'Che cosa successe quando Mosè prese il serpente per la coda?' },
        o: [
          { en: 'It flew away like a bird', it: 'Volò via come un uccello' },
          { en: 'It turned back into a staff in his hand', it: 'Ridivenne un bastone nella sua mano' },
          { en: 'It turned into a stone', it: 'Diventò una pietra' }
        ],
        a: 1
      }
    },

    { key: 'send', v: ['e312'],
      t: { en: '“I will be with you”', it: '«Io sarò con te»' },
      n: { en: 'God also promised to send Moses’ brother Aaron to help him speak (4:14–16). With God’s staff in his hand, Moses set out for Egypt—trusting the One who promised, “I will be with you” (4:20).',
           it: 'Dio promise anche di mandare suo fratello Aaronne per aiutarlo a parlare (4:14-16). Con il bastone di Dio in mano, Mosè partì verso l’Egitto, confidando in Colui che aveva promesso: «Io sarò con te» (4:20).' },
      art: () => DESERT({ sky: 'dusk', sunX: 810, sunY: 160 }) +
        `<g class="bob">${moses(470, 472, 1.32)}</g>` +
        P({ x: 350, y: 478, s: 1.15, tunic: '#9c4a3a', veil: '#d9c38f', robe: 1 }) +
        `<use href="#sheep" x="210" y="478"/>`,
      quiz: {
        memory: 1,
        q: { en: 'And God said, “I will be ____ you.”', it: 'E Dio disse: «Va’, perché io sarò ____ te».' },
        o: [{ en: 'with', it: 'con' }, { en: 'far from', it: 'lontano da' }, { en: 'above', it: 'sopra' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>How God is shown.</b> As in Creation and Daniel, the game never draws God as a figure. Exodus 3:2 mentions “the angel of the LORD” in flames of fire, and 3:4 says God called from within the bush, so the bush shines with bright light and flame.</p>
<p><b>Three signs.</b> Exodus 4 gives Moses three signs (the staff-to-snake, his hand, and water from the Nile). The game includes the first sign so the story stays a clear length for children.</p>`,
    it: `<p><b>Come è mostrato Dio.</b> Come in Creazione e Daniele, il gioco non disegna mai Dio come una figura umana. Esodo 3:2 parla dell’«angelo del SIGNORE» in una fiamma di fuoco e 3:4 dice che Dio chiamò di mezzo al pruno, perciò il pruno brilla di fuoco e luce.</p>
<p><b>Tre segni.</b> Esodo 4 dà a Mosè tre segni (il bastone, la mano e l’acqua del Nilo). Il gioco mostra il primo segno per mantenere il racconto scorrevole per i bambini.</p>`
  },
  living: {
    title: { en: 'Scared Before the Solo', it: 'Paura prima del saggio' },
    verse: { en: 'Exodus 3:12', it: 'Esodo 3:12' },
    story: {
      en: '“I can’t do it—my knees are shaking!” Maya whispered backstage before her school choir solo. She felt just like Moses looking at a giant task and wondering why God picked someone ordinary. Then her music teacher smiled and reminded her of Exodus 3:12—when Moses felt too small to speak to Pharaoh, God didn’t say “You’re amazing!”; God promised, “I will be with you.” Taking a deep breath, Maya prayed a quick “Go with me, God,” stepped up to the microphone, and sang with steady joy.',
      it: '«Non ce la faccio, mi tremano le ginocchia!» sussurrò Maia dietro le quinte prima del suo assolo al saggio scolastico. Si sentiva proprio come Mosè davanti a un compito troppo grande. Allora la sua insegnante le ricordò Esodo 3:12: quando Mosè si sentiva inadeguato davanti al faraone, Dio non gli disse «Sei già bravissimo!», ma promise: «Io sarò con te». Maia fece un bel respiro, pregò in silenzio «Signore, resta con me», salì sul palco e cantò con gioia.'
    },
    tryIt: {
      en: 'Next time something feels too big or scary—a test, an apology, or trying something new—whisper “Thank you, God, that you are with me.”',
      it: 'La prossima volta che qualcosa ti sembra troppo difficile — una verifica o una nuova sfida — prega: «Grazie, Signore, perché sei con me».'
    }
  }
});
}
