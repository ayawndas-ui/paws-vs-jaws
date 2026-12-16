# Paws vs Jaws

Tigers against sharks in a goofy 2-minute arcade soccer match. It runs in any phone or desktop browser, with no install and no login.

**Play: https://ayawndas-ui.github.io/paws-vs-jaws/**

## How to play

You are the tigers (orange). Score more than the sharks in 2 minutes. If it's level, the next goal wins.
You always control the tiger nearest the ball, marked with a white ring and arrow.

| | Phone | Keyboard / mouse |
|---|---|---|
| Move | Left thumb, anywhere on the left half | WASD or arrow keys |
| Shoot | Hold SHOOT to charge, release to kick | Hold and release Space, or click the right half of the screen to aim with the mouse |
| Pass | Tap SHOOT | Tap Space |
| Tackle | Tap TACKLE when you don't have the ball | Tap Space |
| Sprint | SPRINT (short burst, then a cooldown) | Shift |
| Pause / mute | Buttons at the top | Esc or P / M |

Power-ups help whichever team grabs them: **yellow** is a speed boost, **pink** makes the ball giant, **blue** freezes the other team.

To install it, open the link and choose Add to Home Screen. After the first visit it works offline.

## Update the game

There is no build step. Edit a file, commit and push to `main`, and GitHub Pages republishes in a minute or two:

```
git add -A
git commit -m "Describe the change"
git push
```

Players get the new version the next time they open the game online.

| File | What it is |
|---|---|
| `index.html` | The whole game. The settings worth changing are at the top of the script: match length, speeds, difficulty |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home-screen name and icon |

Run it locally with `python -m http.server 8000`, then open http://localhost:8000.
