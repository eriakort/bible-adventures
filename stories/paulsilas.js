/* Paul and Silas in Prison — Acts 16:22–34 */
{
const B = window.BA, P = B.person;

const paul = (x, y, s = 1.28, o = {}) => P({ x, y, s, tunic: '#5b7fa6', hair: '#2a1a0c', beard: 1, robe: 1, skin: '#c48654', ...o });
const silas = (x, y, s = 1.25, o = {}) => P({ x, y, s, tunic: '#8a5a3a', hair: '#3b2414', beard: 1, robe: 1, skin: '#c98b5b', ...o });
const jailer = (x, y, s = 1.28, o = {}) => P({
  x, y, s, tunic: '#6e737b', hair: '#1e1408', beard: 1,
  over: '<path d="M-16 -72 h32 v22 h-32z" fill="#9aa4b0" opacity=".8"/>' + (o.over || ''),
  ...o
});

const PRISON = (open = 0, dark = 1) => `
  <rect width="960" height="540" fill="${dark ? '#2b2c34' : '#635c55'}"/>
  ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 75} H960" stroke="#1e1f26" stroke-width="2" opacity=".45"/>`).join('')}
  <rect y="430" width="960" height="110" fill="#4f4840"/>
  <path d="M0 430 H960" stroke="#302b25" stroke-width="4"/>
  <!-- Cell doorway -->
  <rect x="650" y="160" width="150" height="270" rx="6" fill="${open ? '#101830' : '#1b1c22'}" stroke="#3a332b" stroke-width="8"/>
  ${open
    ? `<rect x="795" y="164" width="38" height="262" fill="#5a3a1e" stroke="#3b2414" stroke-width="3"/>
       <circle cx="710" cy="215" r="2.2" fill="#fff"/><circle cx="755" cy="195" r="1.8" fill="#fff"/><circle cx="745" cy="255" r="2" fill="#fff"/>`
    : `${[680, 710, 740, 770].map((bx) => `<rect x="${bx}" y="164" width="8" height="264" fill="#6f757e"/>`).join('')}
       <rect x="654" y="290" width="142" height="10" fill="#525760"/>`}
  <!-- Wooden stocks on floor -->
  <rect x="290" y="420" width="210" height="20" rx="4" fill="#6b4423" stroke="#3b2414" stroke-width="2"/>`;

const NOTES = (show) => show ? `<g class="bob" fill="#ffd86a">
  <circle cx="320" cy="210" r="8"/><path d="M327 210 v-34 l22 -6 v34" stroke="#ffd86a" stroke-width="4" fill="none"/><circle cx="342" cy="204" r="8"/>
  <circle cx="465" cy="185" r="7"/><path d="M471 185 v-30" stroke="#ffd86a" stroke-width="4"/>
  <circle cx="545" cy="222" r="8"/><path d="M552 222 v-32 l18 -5 v32" stroke="#ffd86a" stroke-width="4" fill="none"/><circle cx="563" cy="217" r="8"/>
</g>` : '';

B.register({
  id: 'paulsilas',
  title: { en: 'Paul and Silas in Prison', it: 'Paolo e Sila in prigione' },
  ref: { en: 'Acts 16:22–34', it: 'Atti 16:22-34' },
  book: { en: 'Acts ', it: 'Atti ' },
  cover: 1,
  V: {
    a1625: { r: '16:25', en: 'About midnight Paul and Silas were praying and singing hymns to God, and the other prisoners were listening to them.', it: 'Verso la mezzanotte Paolo e Sila, pregando, cantavano inni a Dio; e i carcerati li ascoltavano.' },
    a1626: { r: '16:26', en: 'Suddenly there was such a violent earthquake that the foundations of the prison were shaken. At once all the prison doors flew open, and everyone’s chains came loose.', it: 'A un tratto vi fu un gran terremoto, la prigione fu scossa dalle fondamenta; e in quell’istante tutte le porte si aprirono e le catene di tutti si spezzarono.' },
    a1630: { r: '16:30', en: 'He then brought them out and asked, ‘Sirs, what must I do to be saved?’', it: 'poi li condusse fuori e disse: «Signori, che debbo fare per essere salvato?»' },
    a1631: { r: '16:31', en: 'They replied, ‘Believe in the Lord Jesus, and you will be saved—you and your household.’', it: 'Ed essi risposero: «Credi nel Signore Gesù, e sarai salvato tu e la tua famiglia».' }
  },
  scenes: [
    { key: 'cell',
      t: { en: 'Locked in the inner cell', it: 'Chiusi nella prigione interna' },
      n: { en: 'In the city of Philippi, Paul and Silas told people about Jesus, and angry leaders threw them into prison (Acts 16:22–23). The jailer put them in the inner cell and fastened their feet in wooden stocks (16:24).',
           it: 'Nella città di Filippi, Paolo e Sila parlavano di Gesù, e i magistrati li fecero mettere in prigione (Atti 16:22-23). Il carceriere li chiuse nella cella interna e strinse i loro piedi nei ceppi di legno (16:24).' },
      art: () => PRISON(0, 1) +
        paul(350, 424, 1.24) + silas(445, 424, 1.22) +
        P({ x: 135, y: 432, s: 1.05, tunic: '#6a5a3a', beard: 1 }) +
        P({ x: 205, y: 434, s: 1.02, tunic: '#4a5a6a', beard: 1 }),
      quiz: {
        q: { en: 'Where did the jailer put Paul and Silas?', it: 'Dove mise il carceriere Paolo e Sila?' },
        o: [
          { en: 'In the inner cell, with their feet in the stocks', it: 'Nella prigione interna, con i piedi nei ceppi' },
          { en: 'In the king’s garden', it: 'Nel giardino del re' },
          { en: 'On a fishing boat', it: 'Su una barca da pesca' }
        ],
        a: 0
      }
    },

    { key: 'sing', ...B.steps({
        act: 'sing', n: 3, sfx: 'sparkle',
        btn: (k) => ({ en: k === 0 ? 'Pray & sing' : k === 1 ? 'Sing louder!' : 'Keep singing!', it: k === 0 ? 'Prega e canta' : k === 1 ? 'Canta più forte!' : 'Continua a cantare!' }),
        label: { en: 'Songs at midnight', it: 'Canti a mezzanotte' },
        msgs: [
          { en: 'At midnight Paul and Silas prayed!', it: 'A mezzanotte Paolo e Sila pregavano!' },
          { en: 'They sang hymns to God—and the prisoners listened!', it: 'Cantavano inni a Dio, e i carcerati li ascoltavano!' }
        ],
        done: { en: 'Joyful hymns filled the dark prison!', it: 'Inni di gioia riempirono la prigione buia!' }
      }),
      v: ['a1625'],
      t: { en: 'Singing at midnight', it: 'Canti a mezzanotte' },
      n: { en: 'It was dark and their backs hurt—yet about midnight Paul and Silas chose to pray and sing hymns to God! Tap to join their midnight song.',
           it: 'Era buio ed erano doloranti, eppure verso mezzanotte Paolo e Sila si misero a pregare e a cantare inni a Dio! Tocca per unirti al loro canto.' },
      art: (d, a) => {
        const k = B.k(d, a, 3);
        return PRISON(0, 1) +
          (k >= 1 ? `<circle class="pulse" cx="400" cy="340" r="${110 + k * 24}" fill="url(#holy)" opacity=".45"/>` : '') +
          NOTES(k >= 1) +
          paul(350, 424, 1.24, { armR: 'M12 -66 Q24 -84 26 -100' }) +
          silas(445, 424, 1.22, { armL: 'M-12 -66 Q-24 -84 -26 -100' }) +
          P({ x: 145, y: 432, s: 1.05, tunic: '#6a5a3a', beard: 1 }) +
          P({ x: 215, y: 434, s: 1.02, tunic: '#4a5a6a', beard: 1 });
      },
      quiz: {
        q: { en: 'What were Paul and Silas doing at midnight?', it: 'Che cosa facevano Paolo e Sila verso mezzanotte?' },
        o: [
          { en: 'Sleeping soundly', it: 'Dormivano profondamente' },
          { en: 'Praying and singing hymns to God', it: 'Pregavano e cantavano inni a Dio' },
          { en: 'Digging a tunnel', it: 'Scavavano un tunnel' }
        ],
        a: 1
      }
    },

    { key: 'quake', task: 1, v: ['a1626'], redrawOnDone: 1,
      t: { en: 'The earthquake!', it: 'Il terremoto!' },
      n: { en: 'Suddenly God shook the whole prison! Tap the cell door to feel the earthquake and see every door fly open.',
           it: 'All’improvviso Dio scosse tutta la prigione! Tocca la porta della cella per sentire il terremoto e vedere tutte le porte spalancarsi.' },
      art: (d) => PRISON(d, 1) +
        NOTES(1) +
        (d ? '' : `<g data-act="quake" tabindex="0" role="button" aria-label="prison door"><circle class="ring" cx="725" cy="295" r="76" fill="none" stroke="#ffd86a" stroke-width="4"/><rect x="645" y="160" width="160" height="270" fill="transparent"/></g>`) +
        paul(350, 424, 1.24, { armR: 'M12 -66 Q24 -80 28 -96' }) +
        silas(445, 424, 1.22, { armL: 'M-12 -66 Q-24 -80 -28 -96' }) +
        P({ x: 145, y: 432, s: 1.05, tunic: '#6a5a3a', beard: 1 }),
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'quake') return;
        a.sfx('crumble');
        a.fx('shake');
        a.fx('dust', 725, 420);
        a.done({ en: 'All the prison doors flew open, and everyone’s chains came loose!', it: 'Tutte le porte si aprirono e le catene di tutti si spezzarono!' });
      },
      taskHTML: (a) => a.st.done ? '' : `<button class="big" data-act="quake">${a.T({ en: 'Shake the prison!', it: 'Scuoti la prigione!' })}</button>`,
      quiz: {
        q: { en: 'What happened during the earthquake?', it: 'Che cosa successe durante il terremoto?' },
        o: [
          { en: 'All the prison doors flew open and everyone’s chains came loose', it: 'Tutte le porte si aprirono e le catene di tutti si spezzarono' },
          { en: 'Only one window broke', it: 'Si ruppe solo una finestra' },
          { en: 'The roof filled with snow', it: 'Il tetto si riempì di neve' }
        ],
        a: 0
      }
    },

    { key: 'jailer', task: 1, v: ['a1630'], redrawOnDone: 1,
      t: { en: '“Don’t harm yourself! We are all here!”', it: '«Non farti del male, siamo tutti qui!»' },
      n: { en: 'The jailer woke up, saw the doors wide open, and was terrified the prisoners had escaped (16:27). Paul shouted, “We are all here!” The jailer called for lights and rushed in trembling (16:28–29). Tap the jailer’s light!',
           it: 'Il carceriere si svegliò, vide le porte spalancate e temette che i prigionieri fossero fuggiti (16:27). Paolo gridò: «Siamo tutti qui!» Il carceriere chiese un lume ed entrò tremando (16:28-29). Tocca la luce!' },
      art: (d) => PRISON(1, !d) +
        paul(330, 424, 1.24, { armR: 'M12 -66 Q26 -72 34 -78' }) +
        silas(415, 424, 1.22) +
        `<g data-act="light" tabindex="0" role="button" aria-label="torch light">
          ${d ? '<circle class="pulse" cx="620" cy="300" r="140" fill="url(#holy)" opacity=".85"/>' : '<circle class="ring" cx="620" cy="305" r="56" fill="none" stroke="#ffd86a" stroke-width="3.5"/>'}
          <rect x="570" y="250" width="100" height="120" fill="transparent"/>
          ${jailer(560, 428, 1.24, { flip: 1, armR: 'M12 -66 Q26 -78 30 -96', over: '<rect x="26" y="-114" width="7" height="24" fill="#6b4423"/><path class="flicker" d="M29.5 -114 q-6 -10 0 -18 q6 8 0 18" fill="#f6b84a"/>' })}
        </g>`,
      act: (el, a) => {
        if (a.st.done || el.dataset.act !== 'light') return;
        a.done({ en: '“Sirs, what must I do to be saved?”', it: '«Signori, che debbo fare per essere salvato?»' });
      },
      taskHTML: (a) => a.st.done ? '' : `<span>${a.T({ en: 'Tap the jailer’s light', it: 'Tocca il lume del carceriere' })}</span>`,
      quiz: {
        q: { en: 'Why didn’t Paul and Silas run away when the doors flew open?', it: 'Perché Paolo e Sila non scapparono quando le porte si aprirono?' },
        o: [
          { en: 'They stayed so the jailer wouldn’t be harmed and could hear about Jesus', it: 'Restarono per salvare il carceriere e parlargli di Gesù' },
          { en: 'They lost their shoes', it: 'Avevano perso i sandali' },
          { en: 'It was raining outside', it: 'Fuori pioveva forte' }
        ],
        a: 0
      }
    },

    { key: 'believe', v: ['a1631'],
      t: { en: 'Joy for the whole household', it: 'Gioia per tutta la famiglia' },
      n: { en: 'Paul and Silas told the jailer and his whole family about Jesus. That very hour of the night the jailer washed their wounds, was baptized with his household, set a meal before them, and was filled with joy because he had come to believe in God (16:32–34)!',
           it: 'Paolo e Sila annunciarono Gesù al carceriere e a tutta la sua famiglia. In quella stessa ora della notte il carceriere lavò le loro piaghe, fu battezzato con i suoi, preparò loro la tavola e si rallegrò molto perché aveva creduto in Dio (16:32-34)!' },
      art: () => `<rect width="960" height="540" fill="#ecd7ad"/><rect y="430" width="960" height="110" fill="#b88a5a"/><rect x="330" y="340" width="300" height="90" fill="#8a5a2b"/><rect x="315" y="330" width="330" height="18" rx="4" fill="#a8703b"/>` +
        `<ellipse cx="420" cy="322" rx="22" ry="9" fill="#d9a55e"/><ellipse cx="530" cy="322" rx="22" ry="9" fill="#d9a55e"/>` +
        `<g class="bob">${paul(365, 442, 1.24)}${silas(595, 442, 1.22, { flip: 1 })}</g>` +
        jailer(480, 442, 1.24) +
        P({ x: 225, y: 446, s: 1.15, tunic: '#a35b3a', veil: '#d9c38f', robe: 1 }) +
        P({ x: 165, y: 452, s: .78, tunic: '#d8a73c', hair: '#2a1a0c' }),
      quiz: {
        memory: 1,
        q: { en: 'They replied, “Believe in the Lord Jesus, and you will be ____—you and your household.”', it: 'Ed essi risposero: «Credi nel Signore Gesù, e sarai ____ tu e la tua famiglia».' },
        o: [{ en: 'saved', it: 'salvato' }, { en: 'rich', it: 'ricco' }, { en: 'famous', it: 'famoso' }],
        a: 0
      }
    }
  ],
  notes: {
    en: `<p><b>Gentleness in Acts 16.</b> Verse 22–23 describes Paul and Silas being stripped and beaten with rods before being jailed, and verse 27 notes the jailer drew his sword thinking the prisoners had fled. The game mentions the arrest and fear clearly without showing weapons or wounds.</p>
<p><b>Stocks.</b> Roman prison stocks locked a prisoner’s ankles into heavy wooden blocks, making it impossible to stretch out comfortably—which makes Paul and Silas’s midnight singing all the more remarkable.</p>`,
    it: `<p><b>Delicatezza in Atti 16.</b> I versetti 22-23 raccontano che Paolo e Sila furono percossi prima del carcere, e 16:27 dice che il carceriere sguainò la spada temendo la fuga dei prigionieri. Il gioco racconta i fatti con fedeltà senza mostrare armi né ferite.</p>
<p><b>I ceppi.</b> I ceppi di legno bloccavano le caviglie dei prigionieri, rendendo difficile riposare: per questo il loro canto di lode a mezzanotte è ancora più straordinario.</p>`
  },
  living: {
    title: { en: 'A Song on a Rainy Day', it: 'Un canto quando va tutto storto' },
    verse: { en: 'Acts 16:25', it: 'Atti 16:25' },
    story: {
      en: 'Everything seemed to go wrong on Hannah’s birthday: rain flooded the backyard, the outdoor treasure hunt was cancelled, and the power flickered off. Sitting by a flashlight, Hannah remembered Acts 16:25—when Paul and Silas sat in a dark cell with locked feet, they sang praises to God at midnight anyway! Hannah grabbed her ukulele and started singing a favorite worship song with her family. Soon everyone was laughing, making shadow puppets by flashlight, and turning a “ruined” night into their favorite birthday memory.',
      it: 'Il giorno del compleanno di Anna sembrava andare tutto storto: la pioggia allagò il giardino, la caccia al tesoro saltò e saltò persino la corrente! Seduta vicino alla torcia, Anna si ricordò di Atti 16:25: in una prigione buia e con i piedi nei ceppi, Paolo e Sila si misero a cantare inni a Dio! Anna prese una vecchia chitarra giocattolo e iniziò a cantare con la famiglia. In un attimo stavano ridendo tra le ombre cinesi della torcia, trasformando una serata «rovinata» nel compleanno più bello.'
    },
    tryIt: {
      en: 'When a day feels frustrating or hard, sing a worship song or thank God for three good things you still have today.',
      it: 'Quando una giornata ti sembra difficile o storta, canta un canto di lode o ringrazia Dio per tre cose belle che hai oggi.'
    }
  }
});
}
