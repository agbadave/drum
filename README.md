# Drum Kit

A small browser drum kit built with plain HTML, CSS, and JavaScript. Click a drum pad or press its key to play the sound.

The five pads spell out **D-a-v-i-d**, and each one plays a different drum sample.

## Demo

Open `index.html` in any modern browser. No build step or install is needed.

<!-- If you enable GitHub Pages for this repo, put the live link here:
Live demo: https://agbadave.github.io/drum/ -->

## How it works

| Pad | Key | Sound |
|-----|-----|-------|
| D | Shift + D | Crash cymbal |
| a | A | Kick drum |
| v | V | Snare |
| i | I | Tom 1 |
| d | D | Tom 2 |

`index.js` keeps a map from each pad letter to its sound file. Clicking a pad or pressing its key plays the matching file from `recordings/` and briefly animates the pad.

## Project structure

```
drum/
├── index.html      # Page layout and the five drum pads
├── index.js        # Click/keyboard handling and sound playback
├── styles.css      # Pad styling and background images
├── img/            # Drum artwork used on the pads
└── recordings/     # MP3 drum samples (crash, kick, snare, toms)
```

## Run locally

```bash
git clone https://github.com/agbadave/drum.git
cd drum
# then open index.html in your browser
```

## Roadmap

- [x] Keyboard support
- [x] Kick and snare samples wired up
- [x] Each pad's image matches the sound it plays
- [x] Pad animation when a sound plays
- [x] Responsive layout for phones
- [ ] Live demo on GitHub Pages
- [ ] Add pads for the unused toms (tom-3, tom-4)
- [ ] Record and play back a beat

## Contributing

Issues and pull requests are welcome. If you want to pick up an item from the roadmap, open an issue first so we don't duplicate work.

## Author

Built by [David Olalere](https://github.com/agbadave), with love from Ikorodu.
