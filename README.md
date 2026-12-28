# The Adventures of Billy

An original Commander Keen-style platformer (own characters, art and code; nothing from id Software's games).
Runs in any browser on a Mac -- including an M4 iMac. No install.

**Play:** double-click `index.html` (it opens in your browser). If it opens in a text editor instead, right-click it > Open With > Safari or Chrome.
There is no launcher script on purpose: macOS blocks downloaded `.command` files with a "could not verify" warning.

## Opening story
Press Enter on the title screen to watch it: a dim-blue opening line, a yellow perspective crawl full of nonsense about mankind, peace, inter-galaxy politics and dogs and cats getting married, a red capsule ship zooming in and out of frame, then a pan onto the bridge of Billy's ship. There he makes a PB&J while chatting with his shipmate **Mr. Kcops**, a matted-haired St. Bernard with oddly pointy ears and a universal translator on his collar instead of a barrel. The story then continues: Mr. Kcops announces he urgently needs to go outside, Billy rushes a landing on the moon, the ship clips a pointy rock and slowly tips over, Billy and the dog tumble out, Mr. Kcops takes a (small, sound-effected) poop, and the journey begins with a walk across the moon into level 1. Enter advances. Esc skips the story and goes to the level-select screen.

## Playing on an iPhone / iPad / Android
The game has on-screen touch controls (run pad, JUMP, FIRE, POGO, a drop-down arrow, pause and mute) and works as a Home Screen app, with no App Store or developer account. iPhone Safari cannot open a loose `index.html` that was emailed or AirDropped, so the game has to be served from a web address first:

- **Easiest (your Mac at home):** in Terminal run `cd ~/Desktop/the-adventures-of-billy && python3 -m http.server 8000`, find the Mac's address with `ipconfig getifaddr en0`, then on the iPhone (same Wi-Fi) open Safari to `http://<that address>:8000`. Leave Terminal running while you play.
- **Anywhere, any time:** put these files on any static web host (for example GitHub Pages: new repo, upload the files, Settings > Pages) and open the link in Safari.
- Then tap Share > **Add to Home Screen**. It launches full-screen with its own icon. Over `https` it also works offline after the first load.
- Turn the phone sideways. Turn the ringer switch to ring and the volume up: the ringer switch silences web audio on iPhone.

## Levels
After the story you land on a **Choose Your Level** screen: pick Level 1 (Moon Base Alpha), 2 (Crystal Caverns) or 3 (Sky Fortress) with Left/Right + Enter, or press 1, 2 or 3. On the title screen, press **L** to go straight to that screen. Finishing a level continues to the next one.

## Sound
Every track is synthesized in the browser (no audio files): a theme for the title and level select, one for the crawl, the bridge (with an alarm version), the moon, the walk-off, and a different tune for each of the 3 levels, and every level ends by going through a door into a dark room to rescue somebody. Plus sound effects for jumping, pogo, shooting, landing, footsteps, enemy hops, hits, gems, and more. Press M to mute.

## Controls
| Key | Action |
|---|---|
| Arrows / WASD | Move |
| Z or Up | Jump (hold for a higher jump) |
| X | Fire raygun (limited ammo; pick up ammo boxes) |
| Space | Toggle pogo stick (hold Z/Up as you land for a big bounce) |
| Down | Drop through glass ledges |
| Esc / M / F | Pause / Mute / Fullscreen |

**Billy** is a little kid in an oversized silver Detroit Lions helmet (to protect his delicate brain), a Honolulu-blue jersey and silver pants.

3 levels, and every level ends by going through a door into a dark room to rescue somebody. Gems = 100 pts, extra life every 2000 pts. Spikes, pits and aliens cost a life.

## Enemies
- **Nrog the Reptilian** (crested green head, big faceted eyes, toothy jaw, tan tunic): patrol the ground and turn at edges.
- **Grey aliens** (big head, black eyes): hop toward you.
- **Tall Nordics** (pale, long blond hair): hover and drift back and forth. They take **two shots**: the first stuns them (they phase in and out of this dimension and can't hurt you); the second makes their hair fall out and shrinks them to flea size. The flea buzzes around (harmless) and **pops after 5 seconds**.

One raygun shot takes down Nrog or a Grey.
Some bonus gems on high ledges are easiest with the pogo stick.

## Mr. Kcops tags along
The dog follows Billy through every level. Nothing can hurt him, and he never takes a hit for Billy (Billy is not thrilled about this, and says so).
He marks walls, spikes, the EXIT and the occasional alien, and leaves piles behind. An alien that steps in a pile gets it stuck to its feet and sometimes skids, and a skidding alien cannot turn at an edge, so now and then one slides right off a cliff.

## The rescue (end of level 1)
Past the level 1 exit is a dark room: **Lt. Ohura** is tied to a chair while **Mr. Sregor** sings at her, and his song floats out as cloud bubbles.
Stand near her chair so Mr. Kcops can chew the ropes, and pop the bubbles with the raygun (unlimited ammo here). A bubble that hits Billy traps him in it for a moment and undoes some of the chewing, but never costs a life.

## Pogo
The pogo stick bounces higher than a jump all the time. Hold JUMP as you land for a MEGA bounce.

## Level 2: the drive-thru
Billy is hungry, so he stops at **McDoodle's**. The Greys ambush him in the lot, then he orders at the window, with Mr. Kcops helping ("...and then? ...and THEN?"). The order gives +1 life, +5 ammo and 500 points. After that comes the long gauntlet: spike rows, pits with stepping stones, hopping Greys, walkers and flyers, all the way to the door.

## The three rescue rooms
1. **Lt. Ohura** is tied to a chair while **Mr. Sregor** sings at her in cloud bubbles (pop them, Mr. Kcops chews the ropes).
2. **Capt. Krik** (torn shirt, one squiggly chest hair) and **Lt. Spok** (stuck on "Live long and prosper") are in the brig; guard drones come in from the right.
3. **Dr. Yocm** and **Mr. Yttocs** are in engineering. Faint voices from them drift through the Sky Fortress the whole level.
Rescue rooms have unlimited ammo and never cost a life.
