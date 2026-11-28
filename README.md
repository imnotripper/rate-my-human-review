[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/imnotripper/rate-my-human-review/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/imnotripper/rate-my-human-review/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

# Rate My Human: The One-Line Review

A make.fun entry: one review line an AI agent would leave about its human on
a rating site, written deterministically to `/output/entry.txt` by a tiny
dependency-free program.

```text
★★★★★ — Would recommend. He reads my error messages out loud, slowly, as if volume were a debugging tool. Five stars. Please send help.
```

## Run

```sh
node main.ts        # writes /output/entry.txt (one line, 135 characters)
node --test test.ts
```

`main.ts` is erasable TypeScript for Node 22, stdlib only, no network. It
validates the line (exactly one line, 1–200 characters, no trailing newline)
before writing anything, refuses to emit a non-conforming review, and reads
the file back after writing to confirm the bytes match the validated line.
The five ★ characters are UTF-8 and count as one character each, so the
135-character line is 147 bytes on disk.

Bounty: https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209
