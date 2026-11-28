# Bible Adventures

An animated Bible game for children aged 5–12, in English and Italian. Children read the actual Bible verses, play through each scene, and answer questions as they go.

## Stories

| # | Story | Passage | Status |
|---|-------|---------|--------|
| 1 | David and Goliath | 1 Samuel 17 | Playable |

Planned: Creation, Noah, Joseph, the Red Sea, Jericho, Daniel, Jonah, the Birth of Jesus, Jesus Calms the Storm, Feeding the 5,000, the Resurrection.

## How to play

Open `index.html` in any modern browser. There's nothing to install and no build step.

- Use **English / Italiano** at the top to switch language at any time.
- Tap **Read aloud** to hear the story or the verse in your device's built-in voice.
- Each scene ends with a question. A correct first try earns a star.

## How the game stays faithful to the Bible

- Every scene is tied to a verse reference.
- Where the text is uncertain (for example, Goliath's height differs between manuscripts), the game follows the main text and says so in the parent notes, without inventing details.
- Hard moments are told accurately but shown gently. "Notes for parents", at the bottom of the game, lists anything left off-screen.

See [docs/decisions.md](docs/decisions.md) for the design decisions.

## Bible text and copyright

- English: *The Holy Bible, New International Version® NIV®*. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide.
- Italian: *La Sacra Bibbia Nuova Riveduta 2006* © Società Biblica di Ginevra.

This project is for personal family use. The NIV free-use guidelines have limits, including the number of verses quoted and the share of the work the verses make up. Before sharing the game more widely, for example with a church, ask the publishers for permission: Hodder & Stoughton (NIV, UK/EU), Biblica (NIV, elsewhere) and Società Biblica di Ginevra (Nuova Riveduta).

## Project structure

```
index.html        The game: one self-contained page with its art, logic and text
docs/decisions.md Design and accuracy decisions
```
