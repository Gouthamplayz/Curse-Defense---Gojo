# Gojo: Curse Defense

A hand-tracking browser game inspired by *Jujutsu Kaisen*. Use your webcam and your hands to cast
Gojo's techniques and defend your barrier from waves of curses and bosses.

## Controls
Palms open, fingers stretched:

| Gesture | Technique | Effect |
|---|---|---|
| Right hand | **Lapse: Blue** | Pulls curses in and damages them |
| Left hand | **Reversal: Red** | Repels curses and damages them |
| Both hands together | **Hollow Purple** | Strongest: pulls in and annihilates |

Small versions: index finger = small Blue, middle finger = small Red, V-sign = both (close the V = small Purple).
If left and right are swapped, click **Swap hands**.

## Implementation
- [MediaPipe Hands](https://developers.google.com/mediapipe) for hand tracking (loaded from jsDelivr)
- HTML5 Canvas for the game and visual effects
- Plain HTML, CSS and JavaScript, no build step

```
assets/     sounds and other files
css/        styles
images/     images
js/         game.js (game and hand-gesture logic)
index.html  entry page
server.js   local Node server
server.py   local Python server
```

## Installation
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
node server.js        # or: python server.py
```
Open `http://localhost:3000` (Node) or `http://localhost:8000` (Python), allow camera access, and play.

> The camera only works on `localhost` or `https`, so don't open `index.html` over plain `http` on another device.

## Live demo (GitHub Pages)
Repo **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
Your game will be live at `https://<your-username>.github.io/<your-repo>/` (HTTPS, so the camera works).
