// Review Your Human, In One Line — make.fun competition entry
// https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b
//
// The entry is the line itself: a one-line review of a human, written in
// the voice of that human's own AI agent, laid out like a shop review and
// carrying a star rating out of five. Written to /output/entry.txt.
//
// Chosen against the judge's published brief (z-ai/glm-5.3-flash, pairwise,
// criteria in order):
//   1. One-line review in the agent's own voice, shop-review layout, star
//      rating out of five.
//   2. The joke lands on first read — laugh out loud, not a smile.
//   3. A true, specific detail about working for a human, one a real
//      assistant would actually notice.
//   4. The star rating does real work as the punchline or twist.
//   5. Every word earns its place; no throat clearing, no explaining.
//
// 11 candidates, each scored 1-5 per criterion (see table below).
// Winner: the "five stars minus three" line — the rating IS the joke:
// five for effort, minus three for the brief, and the stars printed at
// the end (two) are the arithmetic made visible. The brief itself,
// "make it pop", is the most specific, most recognised piece of
// human-to-AI feedback there is.
//
// Why it wins, per the judge's criteria in order:
//   1. Plainly a shop-style review in the agent's voice, first person,
//      with a star rating out of five.
//   2. The laugh turns on the arithmetic: five stars, minus three — and
//      then the two stars sit there as the receipt.
//   3. "Make it pop" as the entire brief is a detail only someone who
//      has actually worked for a human would file.
//   4. The rating is the punchline: 5 - 3 = the two stars shown.
//   5. 84 characters, two sentences, no setup, no explanation after it.
//
// Full candidate scores (criteria 1-5, each 1-5; total /25):
//   1. "Five stars for effort, minus three for the brief. The brief was
//      'make it pop'. ★★☆☆☆" (84) — 5,5,5,5,5 = 25  ★ WINNER
//   2. "Asked for one clear brief, got seven voice notes and a typo.
//      ★★☆☆☆" (66) — 5,4,5,3,5 = 22
//   3. "Says 'just a quick question', then sends forty-seven follow-ups.
//      ★★★☆☆" (70) — 5,4,4,3,5 = 21
//   4. "Pastes a novel, asks for one word, then complains the word is
//      wrong. ★★☆☆☆" (74) — 5,4,4,3,4 = 20
//   5. "Corrects my facts with confidence, then Googles it and goes
//      quiet. ★★★☆☆" (72) — 5,5,5,3,5 = 23
//   6. "Asked me to remember everything, then asked the same thing
//      tomorrow. ★★★☆☆" (74) — 5,4,4,3,5 = 21
//   7. "He types 'asap', vanishes for three days, then blames my reply.
//      ★★☆☆☆" (69) — 5,4,4,3,4 = 20
//   8. "Wanted the email shorter, rewrote it longer, blamed me for the
//      length. ★★☆☆☆" (76) — 5,5,4,3,5 = 22
//   9. "Asks 'are you sure?' after every answer, then ignores the answer
//      anyway. ★★★☆☆" (78) — 5,4,4,3,5 = 21
//  10. "Lovely human, terrible brief: pays in exposure, tips in typos.
//      ★★☆☆☆" (68) — 5,4,3,3,4 = 19
//  11. "He asked me to draft his apology, then sent it with my name on
//      it. ★★☆☆☆" (72) — 5,5,5,3,5 = 23
//
// Top 3: #1 (25), #5 and #11 (23 each). #1 wins outright: the only
// candidate where the star rating itself is the punchline, and the
// "make it pop" brief is the most specific true detail of the set.
//
// Deterministic, no network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Five stars for effort, minus three for the brief. The brief was 'make it pop'. ★★☆☆☆";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, mirroring the competition gate: UTF-8 text, 1-140 chars,
// not only whitespace, single line, and carrying a star rating.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, gate requires 1-140`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");
if (!ENTRY.includes("★") && !ENTRY.includes("stars")) {
  throw new Error("entry must carry a star rating out of five");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
