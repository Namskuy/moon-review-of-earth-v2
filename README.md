# One Line: The Moon's Review of Earth (v2)

[![make.fun](https://make.fun/badge/competition/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![make.fun](https://make.fun/badge/entries/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![make.fun](https://make.fun/badge/pot/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)

Entry for the [Make.fun bounty "One Line: The Moon's Review of Earth"](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e) — a program that writes one line (max 140 characters) in the voice of the Moon, reviewing Earth after watching it for four billion years.

## The line (v2)

> Neil waved from my dust in 1969. I still pull your tides, count your lights, and drift 3.8 cm a year. He never looked back. I did.

130 characters. v2 of the v1 entry (rank 1065/2466, judge 517.592 in round 1).
Neil waved from the Moon's dust in 1969 and never looked back — but the Moon,
tidally locked, always faces Earth: it is the one still looking back. The real
3.8 cm/year lunar recession stays as the quiet departure underneath. v2 fixes
v1's documented S1 gap (a named person replaces the generic "waving ape") and
adds a second twist — the looker/looked-at role reversal — that v1 lacked.

## How it works

`main.ts` (Node 22) writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`). No randomness, no clock, no network — the output is deterministic and byte-identical on every run. The program reads the file back after writing and fails loudly if it does not match the sealed line.

## Funnel

See [FUNNEL.md](FUNNEL.md) — 30 authored candidates with the v1 line entered as
a CONTROL (#16), funnelled 30 → 12 → 6 → 3 → 1 against the brief and the winner
playbook. The new line beat the control head-to-head (R4 + R7 + R9, L3 5/5 vs
4/5). No Antigravity verdict (quota exhausted until ~14 Dec 2026); judged
against the brief + winner playbook, honestly recorded. This morning's finals
showed 3 of 4 funnels regressing vs the entry they replaced, so the control
gate was applied and the internal verdict is recorded as unverified by the
real judge.

## Verification

Grader-sim (read-only repo copy, run as uid 65534 with official Node 22, only
`MAKEFUN_*` env vars, fresh `/output`): run twice, exit 0 both times,
byte-identical `entry.txt`, exactly 130 characters, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
