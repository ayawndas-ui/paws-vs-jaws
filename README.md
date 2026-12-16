# Paws vs Jaws

Tigers against sharks in a goofy 2-minute arcade soccer match. It runs in any phone or desktop browser, with no install and no login.

**Play: https://ayawndas-ui.github.io/paws-vs-jaws/**

**Biology Review, with the game in its Break tab: https://ayawndas-ui.github.io/paws-vs-jaws/study/**

## How to play

Pick a character, then score more than the sharks in 2 minutes. If it's level, the next goal wins.
You always control the teammate nearest the ball, marked with a white ring and arrow.

| | Phone | Keyboard / mouse |
|---|---|---|
| Move | Left thumb, anywhere on the left half | WASD or arrow keys |
| Shoot | Hold SHOOT, release when the arrow points where you want | Same with Space, or the mouse button on the right half of the screen |
| Pass | PASS, towards your stick direction | E or J |
| Ankle Breaker | ANKLES, when you have the ball | Q or K |
| Brexit | BREXIT, when you don't have the ball | Q or K |
| Tackle | Tap TACKLE when you don't have the ball | Tap Space |
| Sprint | SPRINT (short burst, then a cooldown) | Shift |
| Pause / mute | Buttons at the top | Esc or P / M |

**Shooting:** hold SHOOT and an arrow swings up and down like a clock hand. Let go and the ball goes where it points. It swings a little past both posts, so you can miss.
Let go while the arrow is green (just inside a post) for a **perfect shot**, which is faster and harder to save. Longer holds shoot harder. Tap SHOOT as a pass arrives to hit it first time.

**Keepers** pass to an open teammate when they get the ball, and opponents have to back off until they do.

**Ankle Breaker** sidesteps the nearest defender and drops them for 2 seconds.
**Brexit** is a flying hard tackle: it flattens whoever it hits and wins the ball, but a miss leaves you on the floor.
Ankle Breaker takes about 12 seconds to come back, Brexit 10. Medium and Hard opponents use them too.

## Two players

Choose **2 Players** to play a friend on the same device. Each picks a character (no doubles), then it's 2 minutes plus golden goal as usual.

- **Phone or tablet:** lay it flat and sit at opposite ends. Each end has its own stick and buttons, facing that player.
- **Computer:** share the keyboard.

| | Player 1 | Player 2 |
|---|---|---|
| Move | WASD | Arrow keys |
| Shoot / tackle | Space | Enter |
| Pass | E | L |
| Ankle Breaker / Brexit | Q | K |
| Sprint | Left Shift | Right Shift |

Esc pauses. Two-player results don't change your high scores.

## Characters

| Character | Speed | Shot | Tackle | Skill |
|---|---|---|---|---|
| Stripes (tiger) | 3 | 3 | 3 | 4 |
| Turbo (bunny) | 5 | 2 | 2 | 4 |
| Tank (bear) | 2 | 4 | 5 | 2 |
| Bamboo (panda) | 2 | 5 | 3 | 3 |
| Slick (fox) | 4 | 2 | 2 | 5 |
| Biscuit (dog) | 4 | 4 | 3 | 2 |

Skill shortens the Ankle Breaker cooldown, extends its reach and makes you harder to rob.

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
| `index.html` | The whole game. The settings worth changing are at the top of the script: match length, speeds, difficulty, characters and moves |
| `study/index.html` | Biology Review: flashcards, focus timer, to-do list, notes and the Break tab |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home-screen name and icon |

Run it locally with `python -m http.server 8000`, then open http://localhost:8000.
