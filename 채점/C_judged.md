# C — judged categories (Awwwards weights: Design 40 · Usability 30 · Creativity 20 · Content 10)
Source: https://awwwards.com/about-evaluation (weights in ~/kitbag/4_디자인/웹사이트_채점표.md). Anchors: 5 template · 7 consistent system · 9 professional + one distinctive idea, no AI-default look.
Screens: 채점/그림/R10_전_{360,1280}{,_dark}.png, after R10_후_360.png, R10_후_1280_dark.png.

## Reference (bias check, same field) — 서울주거포털 https://housing.seoul.go.kr/ (R10_참고_서울주거포털_{360,1280}.png)
Design 6 (polished photo banners, but generic portal look, crowded) · Usability 6 (carousel, popup button, task buried) · Creativity 4 · Content 6 → weighted 5.6.
(안심전세포털 khug.or.kr/jeonse timed out ×2 from headless; LH 전세임대포털 shot as backup R10_참고_LH_*.png.)

## Ours
| Axis | R10 before | R10 after | Why | 10/10 looks like |
|---|---|---|---|---|
| Design | 6 | 6.5 | Clean token system (4 sizes, spacing scale, colour roles, both themes) but reads as a well-made template; cards are uniform grey boxes | Clear visual rhythm: stage = timeline, pair = two documents meeting, risk level visible at a glance |
| Usability | 8 | 8 | Tabs, progress, deep links, print, keyboard 167/167; long single page | Stage stepper shows where you are in time; sticky mini-TOC on desktop |
| Creativity | 4 | 5 | Added one idea: pair titles as two folded-corner "papers" joined by ↔, and a two-paper mark | The paper motif carried through: match buttons stamp the pair, memo looks like a checklist sheet |
| Content | 8 | 8 | Sourced, plain Korean, real cases | Same + expert review (user question) |
Weighted: before 0.4·6+0.3·8+0.2·4+0.1·8 = 6.4 → after 6.8. Above reference by 1.2: reason = task-first, no carousel/popup, sourced content (design axis itself is not higher).

## R11
| Axis | before | after | Why |
|---|---|---|---|
| Design | 6.5 | 7 | Verdict colours the card edge (green/red/grey); all 3-way titles now papers too → consistent system, status visible at a glance |
| Usability | 8 | 8.5 | Stage tabs ≥600px = equal 5-step time line with connecting line; finished stage gets ✓ |
| Creativity | 5 | 5 | No new idea, only consistency |
| Content | 8 | 8 | — |
Weighted 6.8 → 7.15 (7.2). Screens R11_전/후_*.png.

## Next 3 (in order)
1. Case cards: one visual tag per 수법 type, matching the paper motif. (Creativity)
2. Wide screens: sticky mini-TOC so the 5 sections stay reachable. (Usability)
3. Memo looks like a checklist sheet (paper motif carried through). (Creativity + Design)

## R12
| Axis | before | after | Why |
|---|---|---|---|
| Design | 7 | 7 | Tags fit the system; but the filter row takes 4 lines on 360px (R12_후_360.png) |
| Usability | 8.5 | 8.5 | Filter by 수법 kind (counts on buttons, deep link #case-N clears a hiding filter) helps, but small for one list of 14 |
| Creativity | 5 | 5.5 | Paper motif carried to case cards: each 수법 tag is a folded-corner slip |
| Content | 8 | 8 | 6 kinds grouped by this site, said so in 조사/사례.md:6 (no new facts) |
Weighted 7.15 → 7.25 (7.3). Screens R12_전/후_360.png, R12_전/후_1280_dark.png.

## Next 3 (in order)
1. Wide screens: sticky mini-TOC so the 5 sections stay reachable. (Usability)
2. Memo looks like a checklist sheet (paper motif carried through). (Creativity + Design)
3. Mobile: fold the 수법 filter row into one scrollable line or a short label row. (Design)

## R13
| Axis | before | after | Why |
|---|---|---|---|
| Design | 7 | 7 | Rail uses existing tokens (muted text, accent bar); no new visual idea |
| Usability | 8.5 | 9 | ≥1240px: the 5-section TOC stays fixed in the empty left margin; section being read is bold with an accent bar (aria-current="location"). Long single page no longer loses the map (R13_후_1280.png, R13_후_1280_dark_end.png "5. 출처") |
| Creativity | 5.5 | 5.5 | — |
| Content | 8 | 8 | — |
Weighted 7.25 → 0.4·7+0.3·9+0.2·5.5+0.1·8 = 7.4.

## Next 3 (in order)
1. Memo looks like a checklist sheet (paper motif carried through). (Creativity + Design)
2. Mobile: fold the 수법 filter row into one scrollable line. (Design)
3. Header: give the page one distinctive first-screen element (e.g. 5-stage time line as the hero instead of plain text). (Design + Creativity)

## R14
| Axis | before | after | Why |
|---|---|---|---|
| Design | 7 | 7 | Sheet uses existing tokens (edge, line, accent, no); rules align to 28px line-height; still a text-led first screen |
| Usability | 9 | 9 | Head line "단계 · 서류 ↔ 서류 → 판정" shows the line format to write (aria-hidden; placeholder still gives the example) |
| Creativity | 5.5 | 6 | Paper motif now runs through all three objects: pair titles, 수법 slips, memo sheet (ruled, margin line, folded corner) |
| Content | 8 | 8 | — |
Weighted 7.4 → 0.4·7+0.3·9+0.2·6+0.1·8 = 7.5. Screens R14_전/후_360.png, R14_전/후_1280_dark.png.

## Next 3 (in order)
1. Header: 5-stage time line as the first-screen hero (one distinctive element). (Design + Creativity)
2. Mobile: fold the 수법 filter row into one scrollable line. (Design)
3. Type scale check: h1/h2/lead sizes on 1280 feel flat — give h1 more weight/size contrast. (Design)

## R15
| Axis | before | after | Why |
|---|---|---|---|
| Design | 7 | 7.5 | First screen now has one distinctive element: 5-stage time line (numbered circles on a line, pair counts) right under the title (R15_후_360.png, R15_후_1280_dark.png). Also fixed an R14 CSS bug: stray `.chip` before a comment made the rule `.chip .sheet`, so the memo sheet border and folded corner never rendered |
| Usability | 9 | 9 | Time line links open that stage, move focus to its tab, set #stage-N; done stage turns green with ✓ (same as tabs) |
| Creativity | 6 | 6.5 | The site's idea (check again at each stage) is now the first thing seen, not only inside section 1 |
| Content | 8 | 8 | Stage names and pair counts from data (8·5·5·4·5) |
Weighted 7.5 → 0.4·7.5+0.3·9+0.2·6.5+0.1·8 = 7.8. Screens R15_전/후_360.png, R15_전/후_1280_dark.png.

## Next 3 (in order)
1. Mobile: fold the 수법 filter row into one scrollable line. (Design)
2. Type scale: h1/h2 contrast on 1280 feels flat — larger h1, tighter lead. (Design)
3. Desktop: hero time line and stage tabs repeat each other at 1280 — make the tabs lighter or merge. (Design)

## R16
| Axis | before | after | Why |
|---|---|---|---|
| Design | 7.5 | 8 | Phone: 수법 filter row folded from 4 wrapped rows (186px) into one swipeable line (56px), last chip cut at the edge shows more; case cards start right under it (R16_전/후_360_사례.png). Type scale: h1 1.6→2rem, weight 800, lead muted, so title:h2 = 1.6:1 instead of 1.28:1 (R16_후_360.png, R16_후_1280.png). Still 4 sizes |
| Usability | 9 | 9 | Filter row swipes; focus ring kept inside the scroll box (6px pad); keyboard 179/179 |
| Creativity | 6.5 | 6.5 | — |
| Content | 8 | 8 | — |
Weighted 7.8 → 0.4·8+0.3·9+0.2·6.5+0.1·8 = 8.0.

## Next 3 (in order)
1. Desktop: hero time line and stage tabs repeat each other at 1280 — make the tabs lighter or merge. (Design)
2. Creativity: one more purpose-specific idea (e.g. pair cards show the two papers side by side as an overlay "대조" view). (Creativity)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R17
| Axis | before | after | Why |
|---|---|---|---|
| Design | 8 | 8.5 | At 1280 the hero time line and the stage tabs drew the same 5 stages as two lines 150px apart (tabs were boxes on a connector line). Tabs ≥600px are now a quiet underline strip: no boxes, no connector, small text in one line, selected = accent underline + bold + colour; height 70→40px; "5. 살면서 만기까지" no longer wraps (R17_전/후_1280.png, R17_후_768.png, R17_후_1280_dark.png). The header line is now the only "line" motif |
| Usability | 9 | 9 | Tabs keep 3 selection cues, focus ring inset, 40px height; keyboard 179/179 |
| Creativity | 6.5 | 6.5 | — |
| Content | 8 | 8 | — |
Weighted 8.0 → 0.4·8.5+0.3·9+0.2·6.5+0.1·8 = 8.2.

## Next 3 (in order)
1. Creativity: pair cards — a "대조" view that lays the two papers side by side, the field to compare highlighted on both. (Creativity + Design)
2. Design: 1280 first screen still ends in a grey notice box; check vertical rhythm header→h2 (gap ~150px) and card density. (Design)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R18
| Axis | before | after | Why |
|---|---|---|---|
| Design | 8.5 | 8.5 | Pair cards keep the same type and spacing; the paper tags now join their sheet bodies (one shape per paper), so the card top reads as a picture, not a tag row (R18_전/후_360_at.png, R18_후_1280_dark_at.png) |
| Usability | 9 | 9 | "무엇을 맞추나" text moved into the band (eyes) and a visually hidden dt/dd (screen readers): same words, same order; keyboard 179/179, axe 0 |
| Creativity | 6.5 | 7.5 | One purpose-only idea: the papers lie side by side and one highlighter band crosses all of them on the field to compare — "same field on both papers" shown before reading. 3-way pairs get 3 sheets |
| Content | 8 | 8 | Band text is the existing "what" field, nothing new |
Weighted 8.2 → 0.4·8.5+0.3·9+0.2·7.5+0.1·8 = 8.4.

## Next 3 (in order)
1. Design: 1280 first screen still ends in a grey notice box; check vertical rhythm header→h2 (gap ~150px) and card density. (Design)
2. Creativity: when 다름 is picked, show the band split (mismatch mark) on the papers — verdict drawn on the same picture. (Creativity)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R19
| Axis | before | after | Why |
|---|---|---|---|
| Design | 8.5 | 8.5 | 1280 first screen no longer closes on a filled grey box: the notice is a margin note (3px left rule, no fill), header bottom 8→24px at ≥1240 so it closes 24/24 like it opens; header→h2 gap unchanged at 48 (KRDS). Cleaner, but not a full step: the wide screen still leaves ~40% empty right of the 830px column (R19_전/후_1280.png, R19_후_360.png) |
| Usability | 9 | 9 | Same words, same order; keyboard 179/179 |
| Creativity | 7.5 | 7.5 | — |
| Content | 8 | 8 | — |
Weighted 8.4 → 8.4 (no gain; one more no-gain round → change approach per rubric).

## Next 3 (in order)
1. Creativity: when 다름 is picked, show the band split (mismatch mark) on the papers — verdict drawn on the same picture. (Creativity)
2. Design: ≥1280 empty right side — try a right rail (stage progress / memo count) or widen pair grid to 3 columns. (Design)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R20
| Axis | before | after | Why |
|---|---|---|---|
| Design | 8.5 | 8.5 | Same shapes and tokens; the mark sits in the existing gutter between the papers (R20_전/후_360.png, R20_후_1280_dark.png) |
| Usability | 9 | 9 | Verdict now also shows on the picture, next to the band, not only on the button and card edge; words unchanged (pressed button); keyboard 179/179, axe 0 |
| Creativity | 7.5 | 8 | The verdict is drawn on the same picture: 다름 → the highlighter band breaks at the paper edge and the right piece sits 7px lower (the field doesn't line up) with ≠ in the gap; 맞음 → = in the gap. 3-way pairs break into 3 pieces |
| Content | 8 | 8 | — |
Weighted 8.4 → 0.4·8.5+0.3·9+0.2·8+0.1·8 = 8.5.

## Next 3 (in order)
1. Design: ≥1280 empty right side — try a right rail (stage progress / memo count) or widen pair grid. (Design)
2. Creativity: practice scenario answers drawn on the same paper picture (band per question). (Creativity)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R21
| Axis | before | after | Why |
|---|---|---|---|
| Design | 8.5 | 9 | At ≥1240 the rail + column are centred as one group (equal ~108px margins at 1280) instead of a centred column with the rail stuck left and ~210px empty right — the last composition flaw named in R19. Type, spacing and paper language consistent across 360/1280/dark (R21_전/후_1280.png, R21_후_1280_dark.png) |
| Usability | 9 | 9 | Same words, order, controls; keyboard 179/179 |
| Creativity | 8 | 8 | — |
| Content | 8 | 8 | — |
Weighted 8.5 → 0.4·9+0.3·9+0.2·8+0.1·8 = 8.7.

## Next 3 (in order)
1. Creativity: practice scenario answers drawn on the same paper picture (band per question, break on 다름). (Creativity)
2. Creativity: 수법 cases — show which paper pair "looked right" with the same = mark, so the twist reads as a picture. (Creativity)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R22
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | Same tokens and shapes, smaller (10px paper bottoms, max 30rem); no horizontal scroll at 320/360/1280 (R22_후_360.png, R22_후_1280_dark.png) |
| Usability | 9 | 9 | Words unchanged (맞혔어요/틀렸어요 + 정답 + 내 답 in the li); picture aria-hidden; keyboard 179/179 |
| Creativity | 8 | 8.5 | Practice answers are now drawn in the same paper picture as the pair cards: the papers named in each question side by side, one band with the field + 정답, 다름 → band breaks with ≠, 맞음 → =. The practice section no longer falls back to a plain text list — the one idea now runs through stages and practice |
| Content | 8 | 8 | — |
Weighted 8.7 → 0.4·9+0.3·9+0.2·8.5+0.1·8 = 8.8.

## Next 3 (in order)
1. Creativity: 수법 cases — show which paper pair "looked right" with the same = mark, so the twist reads as a picture. (Creativity)
2. Creativity: practice questions themselves (before reveal) — highlight the rows each question compares in the doc tables on focus/hover. (Creativity)
3. Content: ask user about expert review (B6 3a) — the one lever left for Content 9. (Content)

## R23
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | Same tokens and shapes; dashed slip uses --no border (UI contrast ok); no horizontal scroll 320/360/1280 (R23_후_360.png, R23_후_1280_dark.png) |
| Usability | 9 | 9 | Case text unchanged; picture aria-hidden; keyboard 179/179, axe 0 |
| Creativity | 8.5 | 9 | 수법 cases now in the same paper picture: the papers that "looked right" side by side with band "서류끼리는 맞음" and =, and what sank the deposit as a dashed red slip outside the papers ("안 보인 것: …"). The one idea now runs through pair cards, practice answers and cases |
| Content | 8 | 8 | — |
Weighted 8.8 → 0.4·9+0.3·9+0.2·9+0.1·8 = 8.9.

## Next 3 (in order)
1. Content: ask user about expert review (B6 3a) — the one lever left for Content 9 (stop rule needs C each ≥ 9).
2. Content (no user needed): check each case summary against its source once more; add 시행일/date lines where missing.
3. Creativity: practice questions (before reveal) — highlight the doc-table rows each question compares on focus.

## R24
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | Unchanged (text only) |
| Usability | 9 | 9 | Unchanged; keyboard 180/180 |
| Creativity | 9 | 9 | — |
| Content | 8 | 8.5 | All 5 ⚠️ case claims checked against their own links: 2016나38732, 2020도4462, 24명 송치 confirmed with dates; 2019노1570 and 2020노312 not in any source → removed; case 8 source was a different story → swapped to lawtalk 48238 (2019도16453 confirmed); HUG appraisal line re-sourced to fnnews 2023-02-01. No unsourced claim left. Not 9: no expert review (B6 3a) |
Weighted 8.9 → 0.4·9+0.3·9+0.2·9+0.1·8.5 = 8.95.

## Next 3 (in order)
1. Content: ask user about expert review (B6 3a) — only lever left for Content 9 (stop rule needs each ≥ 9).
2. Content: recheck cases 10–14 numbers against their links the same way.
3. Creativity: practice questions (before reveal) — highlight the doc-table rows each question compares on focus.

## R25
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | Unchanged (text only) |
| Usability | 9 | 9 | Unchanged; keyboard 183/183 |
| Creativity | 9 | 9 | — |
| Content | 8.5 | 8.5 | Cases 10–14 checked against own links: 13 period wrong (2019~2025-08 → 2019~2023-08, 359억, pressian 2023-10-04 added); 14 수법 did not match source → rewritten to source (2020노312 loan fraud + newsis 2026-07-26); 11 figures sourced (newsis 2024-06-17); 12 unsourced service name dropped; 10 SBS figures added. R24 "no unsourced claim left" was generous; now true for all 14. Not 9: no expert review |
Weighted 0.4·9+0.3·9+0.2·9+0.1·8.5 = 8.95.

## Next 3 (in order)
1. Content: ask user about expert review (B6 3a) — only lever left for Content 9.
2. Content: recheck the 7 law entries (시행일, article text) against law.go.kr once more.
3. Creativity: practice questions (before reveal) — highlight the doc-table rows each question compares on focus.

## R26
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | Unchanged (text only) |
| Usability | 9 | 9 | Unchanged; keyboard 183/183 |
| Creativity | 9 | 9 | — |
| Content | 8.5 | 8.5 | 7 law entries checked against own links: 5 confirmed as written; 2024다283668 not in its links and overstated → rewritten to lawtimes 2026-01-13 (2025-12-04, 파기환송, "선순위가 있다" alone not enough); guarantee-insurance duty narrowed to 민간임대주택; HUG 2024-06 appraisal exception added. All 14 cases + 7 laws now match their sources. Not 9: no expert review |
Weighted 0.4·9+0.3·9+0.2·9+0.1·8.5 = 8.95. Second round in a row with no gain → rubric: change approach once.

## Next 3 (in order)
1. Content, new approach (no expert needed): show 확인일 per law/case source on the site; a short "이 사이트가 판단하지 않는 것" limit note; official free legal-help routes (대한법률구조공단 132 already linked? check) — each from an official source.
2. Content: ask user about expert review (B6 3a).
3. Creativity: practice questions (before reveal) — highlight the doc-table rows each question compares on focus.

## R27 (approach change after 2 no-gain rounds)
| Axis | before | after | Why |
|---|---|---|---|
| Design | 9 | 9 | New section 5 blocks reuse h3 + list styles; tel links nowrap |
| Usability | 9 | 9 | Keyboard 190/190; help routes reachable from footer link "상담 창구 자세히" |
| Creativity | 9 | 9 | — |
| Content | 8.5 | 9 | All 14 cases + 7 laws already match sources (R24–26); now the page states what it does NOT judge (safety, live lookups, personal legal advice) and gives sourced official free help routes (법무부 moj 177: 132 무료법률상담 + 임대차분쟁조정위원회; korea.kr 2025-12-22: 전세피해지원센터 7곳, 1533-8119 / 1588-1663, 법률상담 무료). Stale footer count (48 vs 52) fixed. Not 10: no expert review shown |
Weighted 0.4·9+0.3·9+0.2·9+0.1·9 = 9.0. C stop condition met. Remaining stop blocker: B6 93% (3a expert review) → user.
