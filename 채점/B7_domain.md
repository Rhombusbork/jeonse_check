# B7 Domain best practice (NN/g) — items (sources fetched 2026-12-26)
Sources: T = https://www.nngroup.com/articles/tabs-used-right/ (stage tabs) · A = https://www.nngroup.com/articles/accordions-on-desktop/ (case cards, details) · P = https://www.nngroup.com/articles/plain-language-experts/ (all prose).
Format: result · # · item · evidence. Before 52/64 (81%) → R7 60/64 (94%) → R8 62/64 (97%), 7 n/a.
Next action (L2): B7 done (2 justified fails). Go to B8: read `~/kitbag/4_디자인/피드백_모아보기.md` whole, make each line an item in `채점/B8_taste.md`, score with evidence.

## T tabs (20 pass / 2 fail / 3 n/a)
pass · T1 clear groupings · 5 stages by time (계약 전 … 만기)
pass · T2 few tabs · 5
pass · T3 no cross-tab comparison needed · user is at one stage at a time
fail→fixed · T4 non-default tabs must not hide critical content · stages 2–5 are as critical → "다음 시점: N. … →" button at panel end (app.js:150)
pass · T5 tabs on desktop · yes
pass · T6/T7 in-page only, same page · yes
pass · T8 same styling for all tabs · one rule
n/a · T9 nav vs in-page distinction · no nav tabs
fail→fixed · T10/T11 two selection cues, label style changes · fill only → fill + bold 700 (style.css:47)
pass · T12 no thin/low-contrast indicator · full accent fill
pass · T13 unselected visible · all wrap, none hidden
pass · T14 proximity tab→panel · panel 12px below
fail (justified) · T15 single row · 360px wraps to 3 rows; horizontal scroll would hide 4–5 (T13 matters more)
pass · T16 list above panel · yes
pass · T17 high-use first, default · 계약 전 default
pass · T18 grouping by how users live it · by contract timeline
pass · T19 plain labels · yes
fail (justified) · T20 1–2 words · "계약 기간 중·만기" 3 words; shorter loses meaning and label is reused in memo tags
n/a · T21 all caps · Korean
n/a · T22 tab-management controls · none
pass · T23 keyboard · arrows/Home/End, gate 165/165
pass · T24 focus ring · 3px accent outline
pass · T25 links not styled as tabs · TOC is a plain list

## A accordions (20 pass / 0 fail / 1 n/a)
pass · A1 few pieces needed · reader opens the cases that fit
n/a · A2 step-by-step · steps use tabs
pass · A3 independent sections · each case stands alone
pass · A4 FAQ/detail-like · case details, 서류 떼는 곳, 바뀐 법
pass · A5 long content, small screens · 14 cases
pass · A6 majority not required · 5-type summary always visible above
pass · A7/A8/A9/A10 enough content, one level, easy to summarise, no long immersive reading · yes
pass · A11 heading matches panel · case titles
pass · A12 caret · native ▶/▼ marker kept
pass · A13 heading + icon clickable · whole <summary>
pass · A14 heading is a button · native summary
pass · A15 state announced · native details
pass · A16 closed content unreachable · native
pass · A17 many open at once · yes
fail→fixed · A18 Expand/Collapse All · none → "사례 모두 펼치기/접기" (app.js:194), label follows state
pass · A19 no auto-close · yes
fail→fixed · A20 print expands · closed cases printed as titles only, only current stage printed → beforeprint opens all details + prints all 5 stages with picks (app.js:204, style.css:101); afterprint restores
pass · A21 crucial info not hidden · notice, summary, stage pairs all outside accordions

## P plain language (20 pass / 2 fail / 3 n/a)
pass · P1 audience first · 전세 세입자, lead + notice
pass · P2/P3 familiar words, no slang · yes
fail→fixed · P4 define unfamiliar terms · 대항력 (6 uses) and 당해세 (3) undefined → glossary line in 서류 떼는 곳, verified on law.go.kr (주택임대차보호법 제3조① 시행 2026-01-02; 국세기본법 제35조③ 시행 2026-10-02)
pass · P5/P6 jargon only where needed, extras in another layer · details
pass · P7 succinct · median 9 words per sentence
fail→fixed · P8 sentences ≤ 15–20 words · R7 prevent → bullets; R8 re-measure (split at '. ', words by space) found 6 case sentences 16–29 words (how/notes; R7's "13, max 45" counted whole fields) → split, max now 14 (bullets max 15)
pass · P9/P10 one idea per paragraph, no filler · yes
n/a · P11 half of print words · no print edition
pass · P12 revised · R1–R6 edits
n/a · P13/P14 grade level · no validated Korean grade formula; sentence length used instead
pass · P15 measure readability · node one-liner (word counts) each round
fail→fixed · P16 shorten when too high · same 6 sentences as P8, split in 조사/사례.md (R8)
pass · P17 informative headings · numbered h2/h3
fail→fixed · P18 lists/tables for complex content · comma-joined "막을 방법" → bullet list via splitList() (app.js:46, test_app.js)
pass · P19/P20 white space, key words bold · yes
pass · P21 inverted pyramid · lead says what first
pass · P22 overview · 5-type summary
pass · P23 no wall of text · cards + dl
fail→fixed · P24 words people search · "전세사기" absent from meta description → added (index.html:10)
pass · P25 web-writing guidelines · B1–B6
