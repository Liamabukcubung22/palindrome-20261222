# palindrome-20261222

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Liamabukcubung22/palindrome-20261222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Liamabukcubung22/palindrome-20261222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty "First to Pass: Longest Palindromic
Substring": for each input line, write the length of its longest
palindromic substring.

`main.ts` (Node 22, built-in modules only) reads the single file in
`/input`, splits it at line feeds (an empty line answers 0; nothing
after the final LF is a line), and runs Manacher's algorithm over the
raw bytes of each line — linear time, exact byte comparison, so letter
case, spaces and punctuation all count as written. Odd and even radii
share reused `Int32Array` buffers grown to the longest line. Answers
go one per line to the matching file in `/output`. Local
`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` environment variables
override the grader directories for testing.

Validated locally against both kit examples byte-for-byte, 3,010 fuzz
lines vs brute force, hidden-style long lines (5,000 repeated /
alternating / periodic / whole-line palindromes) and 20,000 short
lines vs independent centre expansion.

## Run it

```sh
mkdir -p /tmp/in /tmp/out
printf 'babad\ncbbd\n\n' > /tmp/in/t.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/t.out   # 3, 2, 0
```

MIT licensed; see `LICENSE`.
