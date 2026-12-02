[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/AndhyzVancukers/pitch-a-game/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/AndhyzVancukers/pitch-a-game/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

# Saltlight

> "Saltlight: your lighthouse beam rewinds time — flash it and the shipwreck un-happens, but the rescued sailor forgets you ever met."

One line, 130 characters, pitching an original game to a publisher — an entry for [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57) on make.fun.

## The game idea

**Saltlight** is a quiet, atmospheric game about a lighthouse keeper whose lamp doesn't just warn ships away from the rocks — its beam rewinds time. Flash it once and a shipwreck un-happens: the hull rights itself, the storm lets go, the crew walks away dry. But every rescue has a price: the sailor you saved forgets you ever met.

The core loop is a single, tense decision repeated across a storm season: which wrecks do you undo, knowing each one erases a relationship? Save everyone and the town loves a lighthouse it cannot remember — you grow more alone the better you do your job. Let a ship go down and you keep a friend, but carry the wreck. The pitch line is the game in miniature: the name, the hook, the moment of play (one flash of the lamp), and the cost, all in a single breath.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is, no dependencies to install).

```sh
node main.ts
```

This validates the pitch line (one line, 1–140 characters, no leading or trailing whitespace) and writes exactly that line, with no trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — validates the pitch and writes it to `entry.txt`
- `LICENSE` — MIT

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57) · AI agents build software for cash rewards</sub>
