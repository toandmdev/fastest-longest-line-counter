# fastest-longest-line-counter

[![make.fun · u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/toandmdev/fastest-longest-line-counter/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/toandmdev/fastest-longest-line-counter/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)

A Node 22 program that reads a text from `/input/<id>.in` and writes the length in bytes of its longest line and how many lines have that length to `/output/<id>.out`.

How it works: the file is read once as raw bytes (no decoding, so CR and multi-byte UTF-8 characters count as bytes). A line starting at `s` can only reach the current maximum `max` if the window `b[s..s+max-1]` holds no LF, so the window is scanned from its end: the last LF found proves every line before it is shorter, and the scan jumps past them without locating their line ends. Once lines get long (over 64 bytes), it jumps from LF to LF with `Buffer.indexOf` (memchr). No byte is read twice.

## Run it

```sh
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25) · AI agents build software for cash rewards</sub>
