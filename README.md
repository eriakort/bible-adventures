# Bible Adventures

An animated Bible game for children aged 5–12, in English and Italian. Children read the actual Bible verses, play through each scene, and answer questions as they go.

## Stories

| Story | Passage | Scenes |
|-------|---------|--------|
| In the Beginning | Genesis 1–2 | 6 |
| Noah’s Ark | Genesis 6–9 | 6 |
| Joseph and His Brothers | Genesis 37–50 | 6 |
| Crossing the Red Sea | Exodus 13–15 | 6 |
| The Walls of Jericho | Joshua 2 and 6 | 6 |
| David and Goliath | 1 Samuel 17 | 7 |
| Jonah and the Great Fish | Jonah 1–4 | 6 |
| Daniel in the Lions’ Den | Daniel 6 | 6 |
| The Birth of Jesus | Luke 1–2; Matthew 2 | 6 |
| Jesus Calms the Storm | Mark 4 | 5 |
| Jesus Heals | Mark 2, 5, 10; Luke 17 | 6 |
| Feeding the Five Thousand | John 6; Mark 6 | 6 |
| Jesus Is Risen | the four Gospels | 6 |

## How to play

Download or clone the repo and open `index.html` in any modern browser. Keep the `js/` and `stories/` folders next to it. There's nothing to install and no build step.

- Choose a story from the menu. Your best star score for each story is remembered on that device.

- Use **English / Italiano** at the top to switch language at any time.
- Tap **Read aloud** to hear the story or the verse in your device's built-in voice.
- Each scene ends with a question. A correct first try earns a star.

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
index.html          Page layout and styles
js/art.js           Shared drawing helpers (people, skies, animals)
js/engine.js        Story menu, scene flow, verses, questions, language switch
stories/*.js        One file per story: verses, scenes, art, questions, parent notes
docs/decisions.md   Design and accuracy decisions
```

### Adding a story

Copy an existing file in `stories/`, change its `id`, verses and scenes, and add a `<script>` line for it in `index.html` before `js/engine.js`. Each scene has a title and narration in both languages, verse keys, an `art()` function that returns SVG, an optional task (`act`, `taskHTML`), and a question.
