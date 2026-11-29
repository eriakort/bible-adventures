# Bible Adventures

An animated Bible game for children aged 5–12, in English and Italian. Children read the actual Bible verses, play through each scene, and answer questions as they go.

## Stories

| Story | Passage | Scenes |
|-------|---------|--------|
| In the Beginning | Genesis 1–2 | 6 |
| Noah’s Ark | Genesis 6–9 | 6 |
| Abraham and the Starry Sky | Genesis 12–21 | 5 |
| Joseph and His Brothers | Genesis 37–50 | 6 |
| Moses and the Burning Bush | Exodus 3–4 | 6 |
| Crossing the Red Sea | Exodus 13–15 | 6 |
| The Walls of Jericho | Joshua 2 and 6 | 6 |
| God Calls Samuel | 1 Samuel 3 | 5 |
| David and Goliath | 1 Samuel 17 | 7 |
| Jonah and the Great Fish | Jonah 1–4 | 6 |
| Daniel in the Lions’ Den | Daniel 6 | 6 |
| The Birth of Jesus | Luke 1–2; Matthew 2 | 6 |
| Jesus Calms the Storm | Mark 4 | 5 |
| Jesus Heals | Mark 2, 5, 10; Luke 17 | 6 |
| Feeding the Five Thousand | John 6; Mark 6 | 6 |
| The Good Samaritan | Luke 10:25–37 | 6 |
| Jesus Blesses the Children | Matthew 19:13–15; Mark 10 | 5 |
| Zacchaeus Climbs a Tree | Luke 19:1–10 | 6 |
| Jesus Is Risen | the four Gospels | 6 |
| Paul and Silas in Prison | Acts 16:22–34 | 5 |

## How to play

Run `npm install` and `npm start` (or open via a local server) on port `3000`. You can also install the app onto a tablet or phone for offline play.

- Choose a story from the menu. Your best star score, Sticker Chest badges, and Challenge Crowns are saved on that device.
- Switch between **Ages 5–7** (with optional Auto-read) and **Ages 8–12** (with an interactive memory-verse word builder).
- Use **English / Italiano** at the top to switch language at any time.
- Tap **Read aloud** to hear the story or verse with follow-along word highlighting.
- Tap or drag interactive scene items, discover hidden animal and nature reactions, switch to **Coloring** mode, or **Print** any scene as a coloring page.
- Try **Challenge** from the story shelf for chronological **Timeline Order** and **Quiz Blitz** rounds.

## How the game stays faithful to the Bible

- Every scene is tied to a verse reference.
- Where the text is uncertain (for example, Goliath's height differs between manuscripts), the game follows the main text and says so in the parent notes, without inventing details.
- Hard moments are told accurately but shown gently. "Notes for parents", at the bottom of the game, lists anything left off-screen.

See [docs/decisions.md](docs/decisions.md) for the design decisions.

## Bible text and copyright

- English: *Holy Bible, New International Version® Anglicised, NIV®*. Copyright © 1979, 1984, 2011 by Biblica, Inc.® Used with permission. All rights reserved worldwide.
- Italian: *La Sacra Bibbia Nuova Riveduta 2006* © Società Biblica di Ginevra.

This project is for personal family use. The NIV free-use guidelines have limits, including the number of verses quoted and the share of the work the verses make up. Before sharing the game more widely, for example with a church, ask the publishers for permission: Hodder & Stoughton (NIV, UK/EU), Biblica (NIV, elsewhere) and Società Biblica di Ginevra (Nuova Riveduta).

## Project structure

```
index.html            Page layout, styles, print & coloring CSS, modals
server.js             Express static server on port 3000
manifest.webmanifest  Web App Manifest for tablet/mobile installation
sw.js                 Offline Service Worker caching assets and stories
icons/                SVG and PNG app icons (180, 192, 512, maskable)
js/sfx.js             Procedural Web Audio sound effects
js/art.js             Shared SVG drawing helpers, animals, and stickers
js/engine.js          Story menu, scene flow, drag/drop, speech highlight, Challenge Mode
stories/*.js          One file per story: verses, scenes, art, questions, parent notes
docs/decisions.md     Design and accuracy decisions
```

### Adding a story

Copy an existing file in `stories/`, change its `id`, verses and scenes, add a sticker in `js/art.js`, and add a `<script>` line for it in `index.html` before `js/engine.js` (plus `sw.js` precache list). Each scene has a title and narration in both languages, verse keys, an `art()` function that returns SVG, an optional task (`act`, `taskHTML`), and a question.
