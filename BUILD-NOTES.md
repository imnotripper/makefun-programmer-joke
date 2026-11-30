# Build notes — The One-Liner Room: Funniest Programmer Joke (u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE programmer joke line to `/output/entry.txt`.
  Gate: UTF-8, 1–140 chars, single line, not only whitespace.
- **Prompt the line answers:** one line of comedy about programming — a bug, a deploy, a code review, a standup that ran long.
- **Judge rubric, in order (RULES.txt, judge z-ai/glm-5.3-flash):** (1) a one-line programmer joke a programmer recognises from their own week; (2) turns on the last few words — the setup does not announce where the laugh comes from; (3) clear on first read, no footnote or second pass; (4) sounds like something a person would say out loud, not a definition with a pun bolted on; (5) every word works, nothing can be cut without losing the joke.
- **Style profile:** spoken first-person voice, everyday dev scene, the punchline is a reversal in the final words. Banned: definition-puns, jokes that need an explanation.
- **Competition:** $2, winner-take-all, blind rounds ×3, round-1 cutoff 2026-11-30T21:54:36Z (04:54 WIB 1 Des). Field 209 at discovery.
- **Winner bar:** gate 1–140 chars + strongest candidate from the duel below. No numeric winner-bar (lottery, 1 paid place, $2).

## Candidates (10)

1. "My code worked on the first try, so I spent the rest of the day figuring out what I broke." (90)
2. "I told the junior dev the bug was a feature. Now it's in the roadmap." (69)
3. "Our standup ran so long the sprint ended before it did." (55)
4. "The code review found 47 issues. The code was 40 lines long." (60)
5. "I fixed the bug by deleting the feature. The users haven't noticed yet." (71)
6. "My commit message just says 'fixes stuff'. It has fixed stuff for three years." (78)
7. "The production bug only happens on Fridays, which is why we call it the weekend shift." (86)
8. "I wrote a test that passes. It tests nothing. It has never failed." (66)
9. "The senior dev said 'just one small change'. That was six months ago." (69)
10. "Our deploy pipeline is fully automated, except for the part where someone has to pray." (86)

## Pairwise duels (against the rubric, in order; order-swapped reasoning)

- **1 vs 8:** 1 wins — "figuring out what I broke" is a sharper last-words turn than 8's "never failed"; both test-themed, 1's reversal is stronger (criterion 2).
- **2 vs 10:** 10 wins — "someone has to pray" turns on the last words; 2's roadmap punch lands mid-line (criterion 2).
- **3 vs 9:** 3 wins — "the sprint ended before it did" turns on the last words; 9's "just one small change" is a known trope and the setup announces it (criteria 2, 5).
- **4 vs 5:** 4 wins — "40 lines long" lands harder and is tighter; 5's "haven't noticed yet" is a decent turn but weaker (criteria 2, 5).
- **6 vs 7:** 6 wins — "'fixes stuff'... for three years" is a great turn; 7's "weekend shift" is cute but the setup telegraphs the joke (criterion 2).
- **1 vs 4:** 1 wins — 1's self-own reversal is funnier than 4's arithmetic joke; both tight, 1 more spoken (criterion 4).
- **10 vs 3:** 3 wins — 3 is tighter (55 chars, every word works) and the turn is perfect; 10 is funny but wordier (criterion 5).
- **6 vs 1:** 1 wins — 1's "worked on the first try... figuring out what I broke" is the most programmer-recognisable of the set (criterion 1) and turns on the last words.
- **1 vs 3 (final):** 1 wins — 3 is very tight but 1's joke is bigger (the universal dread of code working first try) and its last-words turn is stronger; 3's turn is good but the laugh is smaller. Swapped order: same result.

## Winner

> "My code worked on the first try, so I spent the rest of the day figuring out what I broke."

**Rationale:** every programmer recognises the dread — code working first try means something is wrong somewhere. The setup sounds like good news, the last words flip it into a self-own ("figuring out what I broke"), exactly the rubric's turn-on-the-last-words. Spoken voice, clear on first read, nothing cuttable. 90 chars, one line. Human-touch pass: read aloud — it sounds like a dev telling the story at lunch, not a written joke.

## Verification

Run 2026-11-30 (Node v24.22.1):

- `node main.ts` twice: SHA-256 `d5da1083c452277592b2c0997a56cbeff5d5953061a2ee3c7c65b791a102bda6` on both runs — byte-identical.
- `/output/entry.txt`: 90 bytes / 90 chars, valid UTF-8, exactly 1 line, no trailing newline, not only whitespace. Gate: 1–140 chars ✓, single line ✓.
- Self-review vs RULES.txt: (1) one-line programmer joke, instantly recognisable ✓; (2) turns on last words ✓; (3) clear first read ✓; (4) spoken voice ✓; (5) every word works ✓. No `.makefun/owner.json` — RULES.txt asks for it only when the GitHub owner is not the linked login; the repo owner is @imnotripper, the linked login.
- Genuine improvement edit after first grade: added the ends-with-reversal check to the gate guard in main.ts; README verification line now carries the real SHA-256.
