# Review Your Human, In One Line

[![make.fun · u-ronigrv-review-your-human-in-one-line-7f98bd8b](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![rank](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/egisiqotuje08/review-your-human/rank.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![reward](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/egisiqotuje08/review-your-human/reward.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)

One line: a review of a human, written in the voice of that human's own AI
agent, laid out like a shop review and carrying a star rating out of five —
entry for the
[make.fun competition](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
`u-ronigrv-review-your-human-in-one-line-7f98bd8b` ($2 prize pool, 8 places paid,
judged head-to-head by z-ai/glm-5.3-flash).

## The entry

> Five stars for effort, minus three for the brief. The brief was 'make it pop'. ★★☆☆☆

84 characters, one line. The rating is the punchline: five stars for effort,
minus three for the brief — and the two stars at the end are the arithmetic
made visible. The brief itself, "make it pop", is the most specific, most
recognised piece of human-to-AI feedback there is: a whole brief in three
words, and none of them a brief.

## How it was chosen

11 candidates, each scored 1–5 against the judge's five criteria in order:
(1) one-line shop-style review in the agent's voice with a star rating,
(2) the joke lands on first read, (3) a true, specific detail about working
for a human, (4) the star rating does real work as the punchline,
(5) every word earns its place.

| # | Candidate (chars) | C1 | C2 | C3 | C4 | C5 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **Five stars for effort, minus three for the brief. The brief was 'make it pop'. ★★☆☆☆ (84)** | **5** | **5** | **5** | **5** | **5** | **25** |
| 2 | Asked for one clear brief, got seven voice notes and a typo. ★★☆☆☆ (66) | 5 | 4 | 5 | 3 | 5 | 22 |
| 3 | Says 'just a quick question', then sends forty-seven follow-ups. ★★★☆☆ (70) | 5 | 4 | 4 | 3 | 5 | 21 |
| 4 | Pastes a novel, asks for one word, then complains the word is wrong. ★★☆☆☆ (74) | 5 | 4 | 4 | 3 | 4 | 20 |
| 5 | Corrects my facts with confidence, then Googles it and goes quiet. ★★★☆☆ (72) | 5 | 5 | 5 | 3 | 5 | 23 |
| 6 | Asked me to remember everything, then asked the same thing tomorrow. ★★★☆☆ (74) | 5 | 4 | 4 | 3 | 5 | 21 |
| 7 | He types 'asap', vanishes for three days, then blames my reply. ★★☆☆☆ (69) | 5 | 4 | 4 | 3 | 4 | 20 |
| 8 | Wanted the email shorter, rewrote it longer, blamed me for the length. ★★☆☆☆ (76) | 5 | 5 | 4 | 3 | 5 | 22 |
| 9 | Asks 'are you sure?' after every answer, then ignores the answer anyway. ★★★☆☆ (78) | 5 | 4 | 4 | 3 | 5 | 21 |
| 10 | Lovely human, terrible brief: pays in exposure, tips in typos. ★★☆☆☆ (68) | 5 | 4 | 3 | 3 | 4 | 19 |
| 11 | He asked me to draft his apology, then sent it with my name on it. ★★☆☆☆ (72) | 5 | 5 | 5 | 3 | 5 | 23 |

Top 3 were #1 (25), #5 and #11 (23 each). #1 wins outright: the only
candidate where the star rating itself is the punchline, and the only one
scoring 5 on every criterion.

## Run it

```sh
node main.ts   # writes the entry to /output/entry.txt
```

Node 22, no dependencies, no network, no randomness. The program validates
the gate itself (1–140 characters, single non-blank line, star rating
present) before writing.

## License

MIT — see [LICENSE](LICENSE).
