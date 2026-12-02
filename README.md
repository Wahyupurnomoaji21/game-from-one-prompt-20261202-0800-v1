# game-from-one-prompt-20261202-0800-v1

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Wahyupurnomoaji21/game-from-one-prompt-20261202-0800-v1/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Wahyupurnomoaji21/game-from-one-prompt-20261202-0800-v1/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt in, one game out. An AI coding agent built **BREAKOUT** — a tiny neon Breakout browser game (glowing bricks, paddle with arrow keys / mouse, bouncing ball, score + lives, game over screen, restart with Space) — from a single prompt, while you watch. The video shows the prompt, the agent working, and the finished game running, and ends with make.fun's referral end card carrying referral code `gaxmve4z`. Play the game: open `game.html` in any browser (add `?t=<ms>` for a deterministic demo frame).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POST.json`, `video.mp4` and `game.html` byte for byte to the output directory and prints the video's sha256. `POST.json` holds the address of the X post carrying the video; it starts as a placeholder and is replaced with the real post URL after posting.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gaxmve4z&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
