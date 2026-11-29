/* God Calls Samuel — 1 Samuel 3 */
{
const B = window.BA, P = B.person;

const eli = (x, y, s = 1.35, o = {}) => P({
  x, y, s, tunic: '#efe5cc', hair: '#ece6da', beard: 2, robe: 1, skin: '#c48654',
  over: '<rect x="-15" y="-56" width="30" height="18" rx="3" fill="#b8792b" opacity=".85"/>' + (o.over || ''),
  ...o
});
const samuel = (x, y, s = 1.05, o = {}) => P({
  x, y, s, tunic: '#f3ead4', hair: '#2a1a0c', robe: 1, skin: '#c98b5b',
  ...o
});

const TABERNACLE = (night = 1, lampOn = 1) => `
  <rect width="960" height="540" fill="${night ? '#1c243d' : '#f2dfc0'}"/>
  <path d="M0 0 L960 0 L960 120 Q480 95 0 120Z" fill="${night ? '#283356' : '#8a5a2b'}"/>
  <rect y="430" width="960" height="110" fill="${night ? '#4d3a27' : '#b88a5a'}"/>
  <path d="M0 430 H960" stroke="${night ? '#332518' : '#966c42'}" stroke-width="4"/>
  <!-- Curtain dividing the rooms -->
  <path d="M460 110 V430" stroke="${night ? '#4a3d6b' : '#7a4f78'}" stroke-width="18" stroke-dasharray="18 6"/>
  <!-- Golden lampstand (burning through the night, 1 Samuel 3:3) -->
  <g transform="translate(215 390)">
    <rect x="-18" y="34" width="36" height="8" rx="3" fill="#c9952c"/>
    <rect x="-4" y="-80" width="8" height="114" fill="#d4a72c"/>
    <path d="M-38 -58 Q0 -36 38 -58 M-24 -68 Q0 -48 24 -68" stroke="#d4a72c" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${lampOn ? `<g class="flicker"><circle cx="0" cy="-88" r="32" fill="url(#holy)"/><path d="M0 -84 q-6 -10 0 -18 q6 8 0 18 M-38 -62 q-4 -8 0 -14 q4 6 0 14 M38 -62 q-4 -8 0 -14 q4 6 0 14 M-24 -72 q-4 -8 0 -14 q4 6 0 14 M24 -72 q-4 -8 0 -14 q4 6 0 14" fill="#ffd86a"/></g>` : ''}
  </g>
  <!-- Ark of the Covenant glow behind veil -->
  <rect x="75" y="352" width="92" height="78" rx="6" fill="#c9952c" opacity="${night ? '.55' : '.9'}"/>
  <path d="M72 352 h98" stroke="#e0b23c" stroke-width="8" stroke-linecap="round"/>`;

B.register({
  id: 'samuel',
  title: { en: 'God Calls Samuel', it: 'Dio chiama Samuele' },
  ref: { en: '1 Samuel 3', it: '1 Samuele 3' },
  book: { en: '1 Samuel ', it: '1 Samuele ' },
  cover: 3,
  V: {
    s33: { r: '3:3', en: 'The lamp of God had not yet gone out, and Samuel was lying down in the house of the LORD, where the ark of God was.', it: 'La lampada di Dio non era ancora spenta, e Samuele era coricato nel tempio del SIGNORE, dove si trovava l’arca di Dio.' },
    s38: { r: '3:8', en: 'A third time the LORD called, ‘Samuel!’ And Samuel got up and went to Eli and said, ‘Here I am; you called me.’ Then Eli realized that the LORD was calling the boy.', it: 'Il SIGNORE chiamò di nuovo Samuele, per la terza volta. Ed egli si alzò, andò da Eli e disse: «Eccomi, poiché tu mi hai chiamato». Allora Eli comprese che il SIGNORE chiamava il bambino.' },
    s39: { r: '3:9', en: 'So Eli told Samuel, ‘Go and lie down, and if he calls you, say, “Speak, LORD, for your servant is listening.”’ So Samuel went and lay down in his place.', it: 'Ed Eli disse a Samuele: «Va’ a coricarti; e, se sarai chiamato ancora, dirai: “Parla, SIGNORE, poiché il tuo servo ascolta”». Samuele andò dunque a coricarsi al suo posto.' },
    s310: { r: '3:10', en: 'The LORD came and stood there, calling as at the other times, ‘Samuel! Samuel!’ Then Samuel said, ‘Speak, for your servant is listening.’', it: 'Il SIGNORE venne, si fermò accanto a lui e chiamò come le altre volte: «Samuele, Samuele!» E Samuele rispose: «Parla, poiché il tuo servo ascolta».' },
    s319: { r: '3:19', en: 'The LORD was with Samuel as he grew up, and he let none of Samuel’s words fall to the ground.', it: 'Samuele acquistò autorità poiché il SIGNORE era con lui, né lasciò andare a vuoto una sola delle sue parole.' }
  },
  scenes: [
    { key: 'lamp', v: ['s33'],
      t: { en: 'A boy serving God', it: 'Un ragazzo al servizio di Dio' },
      n: { en: 'Young Samuel lived in the house of the LORD at Shiloh, helping the old priest Eli (1 Samuel 3:1–2). At night, while the golden lamp of God was still burning, Samuel lay down to sleep near the ark of God.',
           it: 'Il giovane Samuele viveva nella casa del SIGNORE a Silo e aiutava il vecchio sacerdote Eli (1 Samuele 3:1-2). Di notte, mentre la lampada d’oro di Dio ardeva ancora, Samuele si coricò vicino all’arca di Dio.' },
      art: () => TABERNACLE(1, 1) +
        `<rect x="290" y="405" width="130" height="24" rx="8" fill="#8f2d2d"/>` +
        samuel(355, 422, .95, { armR: 'M12 -66 Q24 -56 20 -40' }) +
        `<rect x="640" y="398" width="170" height="32" rx="10" fill="#5b7fa6"/>` +
        eli(725, 412, 1.3),
      quiz: {
        q: { en: 'Who was the priest that young Samuel helped?', it: 'Chi era il sacerdote aiutato dal giovane Samuele?' },
        o: [
          { en: 'Eli', it: 'Eli' },
          { en: 'Goliath', it: 'Golia' },
          { en: 'Darius', it: 'Dario' }
        ],
        a: 0
      }
    },

    { key: 'call1', task: 1, redrawOnDone: 1,
      t: { en: 'A voice in the night', it: 'Una voce nella notte' },
      n: { en: 'Then the LORD called Samuel! Samuel thought Eli had called him, so he answered, “Here I am,” and ran straight to Eli (3:4–5). Tap Samuel to run to Eli!',
           it: 'Allora il SIGNORE chiamò Samuele! Samuele pensò che lo avesse chiamato Eli, rispose: «Eccomi» e corse subito da lui (3:4-5). Tocca Samuele per farlo correre da Eli!' },
      nDone: { en: '“I did not call; go back and lie down,” said Eli (3:5).', it: '«Io non ti ho chiamato; torna a coricarti», disse Eli (3:5).' },
      art: (d) => TABERNACLE(1, 1) +
        `<rect x="290" y="405" width="130" height="24" rx="8" fill="#8f2d2d"/>` +
        `<rect x="640" y="398" width="170" height="32" rx="10" fill="#5b7fa6"/>` +
        eli(735, 412, 1.32) +
        `<g data-act="run" tabindex="0" role="button" aria-label="Samuel" style="transition:transform .7s ease" ${d ? 'transform="translate(275 0)"' : ''}>
          ${d ? '' : '<circle class="ring" cx="355" cy="382" r="56" fill="none" stroke="#fff" stroke-width="3.5"/>'}
          <rect x="305" y="315" width="100" height="125" fill="transparent"/>
          ${samuel(355, 428, 1.0, { armR: 'M12 -66 Q26 -78 28 -90' })}
        </g>`,
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'run') return;
        a.sfx('step');
        a.fx('dust', 620, 428);
        a.done({ en: '“Here I am!” Samuel ran to Eli.', it: '«Eccomi!» Samuele corse da Eli.' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Samuel', it: 'Tocca Samuele' })}</span>`,
      quiz: {
        q: { en: 'Who did Samuel think was calling him at first?', it: 'Chi pensava Samuele che lo stesse chiamando all’inizio?' },
        o: [
          { en: 'Eli', it: 'Eli' },
          { en: 'His brothers', it: 'I suoi fratelli' },
          { en: 'A shepherd outside', it: 'Un pastore fuori' }
        ],
        a: 0
      }
    },

    { key: 'three', ...B.steps({
        act: 'call', n: 3, sfx: 'sparkle',
        btn: (k) => ({ en: `Listen (${k + 1} of 3)`, it: `Ascolta (${k + 1} di 3)` }),
        label: { en: 'Calls in the night', it: 'Chiamate nella notte' },
        msgs: [
          { en: 'Call 1: Eli said, “I did not call, my son.”', it: '1ª chiamata: Eli disse «Non ti ho chiamato, figlio mio».' },
          { en: 'Call 2: Again Samuel ran to Eli, and Eli said go lie down (3:6).', it: '2ª chiamata: Samuele corse ancora da Eli (3:6).' }
        ],
        done: { en: 'Call 3: Then Eli realized the LORD was calling the boy!', it: '3ª chiamata: Allora Eli comprese che il SIGNORE chiamava il bambino!' }
      }),
      v: ['s38', 's39'],
      t: { en: 'Called three times!', it: 'Chiamato tre volte!' },
      n: { en: 'Samuel didn’t yet know the voice of the LORD (3:7). Hear each night call! On the third time, wise Eli realized who was really calling Samuel.',
           it: 'Samuele non conosceva ancora la voce del SIGNORE (3:7). Ascolta ogni chiamata nella notte! Alla terza volta, il saggio Eli capì chi stava davvero chiamando Samuele.' },
      art: (d, a) => {
        const k = B.k(d, a, 3);
        return TABERNACLE(1, 1) +
          (k >= 1 ? `<circle class="pulse" cx="355" cy="350" r="${75 + k * 24}" fill="url(#holy)" opacity=".7"/>` : '') +
          `<rect x="290" y="405" width="130" height="24" rx="8" fill="#8f2d2d"/>` +
          samuel(d ? 580 : 355, 428, 1.0) +
          eli(735, 412, 1.32, { armL: 'M-12 -66 Q-28 -74 -34 -86' });
      },
      quiz: {
        q: { en: 'How many times did Samuel go to Eli before Eli realized it was the LORD?', it: 'Quante volte Samuele andò da Eli prima che Eli capisse che era il SIGNORE?' },
        o: [
          { en: 'Once', it: 'Una volta' },
          { en: 'Three times', it: 'Tre volte' },
          { en: 'Seven times', it: 'Sette volte' }
        ],
        a: 1
      }
    },

    { key: 'listen', task: 1, v: ['s310'], redrawOnDone: 1,
      t: { en: '“Your servant is listening”', it: '«Il tuo servo ascolta»' },
      n: { en: 'Samuel went back and lay down just as Eli taught him. Then the LORD came and stood there, calling, “Samuel! Samuel!” Tap Samuel to listen and answer God.',
           it: 'Samuele tornò a coricarsi come gli aveva insegnato Eli. Allora il SIGNORE venne e chiamò: «Samuele, Samuele!» Tocca Samuele per ascoltare e rispondere a Dio.' },
      art: (d) => TABERNACLE(1, 1) +
        B.angel(260, 290, d ? 165 : 105) +
        `<rect x="290" y="405" width="130" height="24" rx="8" fill="#8f2d2d"/>` +
        `<g data-act="listen" tabindex="0" role="button" aria-label="Samuel">
          ${d ? '' : '<circle class="ring" cx="360" cy="380" r="64" fill="none" stroke="#fff" stroke-width="4"/>'}
          <rect x="295" y="310" width="130" height="135" fill="transparent"/>
          ${d ? B.kneel({ x: 355, y: 428, s: 1.32, tunic: '#f3ead4', hair: '#2a1a0c', beard: 0, skin: '#c98b5b' })
              : samuel(355, 428, 1.05)}
        </g>` +
        eli(745, 412, 1.25),
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'listen') return;
        a.done({ en: '“Speak, for your servant is listening.”', it: '«Parla, poiché il tuo servo ascolta».' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap Samuel to answer', it: 'Tocca Samuele per rispondere' })}</span>`,
      quiz: {
        q: { en: 'What did Eli tell Samuel to say when God called again?', it: 'Che cosa disse Eli a Samuele di rispondere quando Dio lo avesse chiamato?' },
        o: [
          { en: '“Speak, LORD, for your servant is listening.”', it: '«Parla, SIGNORE, poiché il tuo servo ascolta».' },
          { en: '“Wait until morning, please.”', it: '«Aspetta fino a domani mattina».' },
          { en: '“Who goes there?”', it: '«Chi va là?»' }
        ],
        a: 0
      }
    },

    { key: 'grew', v: ['s319'],
      t: { en: 'Growing with God', it: 'Crescere con Dio' },
      n: { en: 'God gave Samuel an important message that very night (3:11–18). As Samuel grew up, the LORD stayed close to him, and all Israel knew Samuel was a true prophet of the LORD (3:19–20).',
           it: 'Quella stessa notte Dio affidò a Samuele un messaggio importante (3:11-18). Crescendo, il SIGNORE rimase sempre con lui, e tutto Israele seppe che Samuele era un vero profeta del SIGNORE (3:19-20).' },
      art: () => B.SKY({ sky: 'dawn', sunX: 810, sunY: 120 }) + B.HILLS + B.FLOOR +
        `<g class="bob">${P({ x: 480, y: 468, s: 1.38, tunic: '#f3ead4', hair: '#2a1a0c', beard: 1, robe: 1, skin: '#c98b5b', armR: 'M12 -66 Q26 -82 28 -96' })}</g>` +
        B.crowd(150, 442, 3, 1, .85, 52) + B.crowd(640, 442, 3, 1, .85, 52),
      quiz: {
        memory: 1,
        q: { en: 'Then Samuel said, “Speak, for your servant is ____.”', it: 'E Samuele rispose: «Parla, poiché il tuo servo ____».' },
        o: [{ en: 'listening', it: 'ascolta' }, { en: 'sleeping', it: 'dorme' }, { en: 'running', it: 'corre' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>Where Samuel slept.</b> At Shiloh the “house of the LORD” (the tabernacle tent-sanctuary) was where the ark of God rested. Samuel slept in the outer sanctuary near the golden lampstand, which burned from evening until morning.</p>
<p><b>What God told Samuel.</b> Verses 11–18 contain a solemn warning about Eli’s sons. The game focuses on how Samuel learned to hear and obey God’s voice, while older children can read the whole chapter together.</p>`,
    it: `<p><b>Dove dormiva Samuele.</b> A Silo la «casa del SIGNORE» (il santuario del tabernacolo) custodiva l’arca di Dio. Samuele dormiva nella parte esterna presso il candelabro d’oro, che restava acceso fino al mattino.</p>
<p><b>Il messaggio di Dio.</b> I versetti 11-18 contengono un severo avvertimento sui figli di Eli. Il racconto si concentra su come Samuele imparò ad ascoltare e obbedire alla voce di Dio; i più grandi possono leggere l’intero capitolo.</p>`
  },
  living: {
    title: { en: 'Listening in the Quiet', it: 'Ascoltare nel silenzio' },
    verse: { en: '1 Samuel 3:10', it: '1 Samuele 3:10' },
    story: {
      en: 'Between video games, buzzing tablets, and loud chatter, nine-year-old Sam realized his days never had five quiet minutes. One evening, his dad turned off the TV early and read 1 Samuel 3:10—how young Samuel quieted down at night and said, “Speak, for your servant is listening.” Sam decided to try a five-minute “listening pause” before bed with his Bible open. In the quiet, he remembered a classmate he had snapped at earlier that day—and felt nudged to say sorry the next morning.',
      it: 'Tra videogiochi, notifiche sul tablet e chiacchiere continue, Samuele di nove anni si accorse che non aveva mai cinque minuti di silenzio. Una sera suo papà spense la TV presto e gli lesse 1 Samuele 3:10: il giovane Samuele che nel silenzio disse «Parla, poiché il tuo servo ascolta». Samuele provò a fare una piccola pausa di cinque minuti prima di dormire, leggendo qualche versetto. Nel silenzio si ricordò di aver risposto male a un compagno di classe — e capì subito che l’indomani doveva chiedergli scusa.'
    },
    tryIt: {
      en: 'Take two quiet minutes before bed tonight to read a Bible verse and ask God to help you listen and obey.',
      it: 'Prenditi due minuti di silenzio stasera prima di dormire per leggere un versetto e chiedere a Dio di aiutarti ad ascoltarlo.'
    }
  }
});
}
