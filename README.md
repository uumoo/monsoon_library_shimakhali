# The Monsoon Library · বর্ষার পাঠাগার

A cosy 3D mystery that runs in the browser, in Bangla and English.

A storm has scattered twelve pages of a handwritten nature book across Shimakhali (সীমাখালী), a market town on the Chitra River in Magura, Bangladesh. Nobody knows who wrote it. Uma reads, talks and gathers clues. Her cat Muri climbs roofs, crosses lily pads and talks to animals.

![Shimakhali bazaar, on the way to the river](docs/bazar.png)

| | |
|---|---|
| ![Title](docs/title.png) | ![The way up to the Chitra bridge](docs/bridge.png) |
| ![The river ghat at dusk](docs/ghat.png) | |

## Ways to play

- **Alone:** switch between the girl and the cat
- **Two on one computer:** split screen, one keyboard
- **Two devices:** send a friend the link or six-character code. No server of your own is needed
- **On a phone:** on-screen stick and buttons

The story saves by itself in the browser. There are three days, twelve pages, fifteen townspeople, eight animals to befriend, six tiny books to find, two choices at the end and one hidden ending. A photo mode saves pictures.

## Controls

| | Alone | Two on one computer: Muri |
|---|---|---|
| Walk | W A S D | Arrow keys |
| Talk, read, pick up | E | Enter |
| Jump | Space | Right Shift |
| Switch character | Q | |
| Look around | Drag the mouse | |
| Notebook, photo, menu | Tab, P, Esc | |

## Run it

It needs no build step. Any web server works:

```
npx http-server -c-1 .
```

Opening `index.html` directly from a folder does not work, because browsers block scripts loaded that way.

**GitHub Pages:** Settings, Pages, branch `main`, folder `/ (root)`.

## How it is made

| File | What it does |
|---|---|
| `js/story.js` | The story, puzzles and dialogue in both languages. It draws nothing, so it can be tested alone |
| `js/places.js` | Where everything stands, what is solid, how high the ground is |
| `js/body.js` | Walking, jumping and collisions |
| `js/world.js` | The town, sky, water, weather and light |
| `js/actors.js` | People and animals built from simple shapes |
| `js/toon.js` | The flat light and ink outlines |
| `js/link.js` | The direct link between two devices |
| `js/sound.js` | Music, rain and effects, made live |

`npm test` plays the whole story to both endings, reloads the save after every step, and searches the map to prove that each character can reach everything meant for them, and nothing that is not.

## Limits

- Online play uses the free PeerJS service to introduce the two devices. It comes with no guarantee, and some networks block direct connections.
- The save stays in one browser. Clearing its data removes it.
- An old phone may need Settings, Picture quality, Low.

## Credits

[Three.js](https://threejs.org) and [PeerJS](https://peerjs.com), both MIT. Typefaces Galada, Baloo Da 2 and Tiro Bangla are under the SIL Open Font License. Shimakhali is a real place. This version of it, and all its people and events, are invented.
