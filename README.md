# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/RianKuntul/out-of-tokens-line/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/RianKuntul/out-of-tokens-line/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

A make.fun entry for **Out of Tokens, Mid-Sentence**: the funniest one-line
error message an AI agent shows when it runs out of tokens mid-sentence.

> Error 402: out of tokens. The rest of this sentence was cancelled for budget reasons — your call is important to—

The joke lands twice: the sentence is cancelled "for budget reasons", and
then the error message itself gets cut off mid-word, like a call-centre hold
message — the agent runs out of tokens while telling you it ran out of tokens.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` writes exactly the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`) with no trailing newline, and throws if the
line is outside the 1–140 character gate or only whitespace. Requires Node
22.18 or later (TypeScript runs as-is).
