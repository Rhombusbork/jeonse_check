# B8 User's own taste — items from `~/kitbag/4_디자인/피드백_모아보기.md` (one feedback line = one item; scored R9 2026-12-26)
Before 22/27 (81%) → after 26/27 (96%), n/a 7.

| # | Feedback line (gist) | Item for this site | Verdict | Evidence / fix |
|---|---|---|---|---|
| 1 | "무엇을 하는 페이지인지 직관적으로 알기 어려움" | purpose clear at first screen | pass | h1 + lead + numbered TOC in first 360px screen (R9_전_360) |
| 2 | "열리다" used for 모집 시작 | words in literal sense | pass | grep 열리/열린/열릴 in data.js/index.html = 0 |
| 3 | "~것"으로 뭉뚱그림 | no object-less 것 | pass | 3 hits, each with its noun ("신분증 (보여 준 것)") |
| 4 | two phrases glued with centered dot | headings/tabs not "A·B" of unrelated things | fail→fixed (sev 2) | tab 5 "계약 기간 중·만기" → "살면서 만기까지" (조사/대조목록.md:55). Case titles "동시진행 · 바지 임대인", "세금 체납 · 당해세" are one scheme + its term: kept |
| 5 | subtle annoying motion | no jitter | pass | style.css has no transition/animation |
| 6 | settings clutter, static settings mixed with filters | none above content | pass | only 5 stage tabs |
| 7 | "이 브라우저에서만 저장" — does the user need it? | no info the user doesn't need | fail→fixed (sev 1) | header "탭을 닫으면 다 사라져요" only matters for the memo, which says it already → removed (index.html:22) |
| 8 | labels unclear without context | jargon explained | pass | glossary 갑구·을구·대항력·당해세 (B2/B7) |
| 9 | filler labels "늘 열려있어요" | no filler labels | pass | card labels 무엇을 맞추나/어디서 떼나/다르면/할 일, all needed |
| 10 | "공식 공지로 이동" style for outside | outside links name destination | pass | host-name links, "GitHub 이슈 (새 창)" |
| 11 | input vs background contrast too low | field visible | pass | textarea border --edge ≥3:1 on bg and card (tools/contrast.py, WCAG 1.4.11) |
| 12 | head position odd / UI breaks | no broken layout | pass | gates: widths 320–1280, WebKit, 200% font |
| 13 | most prominent card must be truly important | strongest element = most important | pass | strongest colour = selected tab (where to start); tinted box = legal notice |
| 14 | long scroll → split the screen | wide screens use the width | fail→fixed (sev 2) | stage cards 2 columns ≥900px, auto-fit back to 1 at 200% font (style.css end); stage list scroll roughly halved (R9_후_1280) |
| 15 | green dot meaning unknown | no unexplained marks | pass | 맞음/다름/모름 have words; source chips explained in 5. 출처 intro |
| 16 | "내 해당" first | what concerns the user first | pass | checklist first, cases second |
| 17 | description under the subheading | intro under each h2 | pass | every section p right after h2 |
| 18 | cards not separated | cards distinct | pass | border + 12px gap |
| 19 | duplicates need tidying | no repeated text | fail→fixed (sev 1) | footer repeated header disclaimer word for word → footer starts "막히면 …" (index.html:88) |
| 20 | "전체 12>" placement | continue-link placement | n/a | no "more" links |
| 21 | images minimal | minimal images | pass | no images, icon only |
| 22 | "AI 티가 남" / "클로드 티" | not AI-default look | n/a | judged in C |
| 23 | "개인설정 다 하면 정신없음" | — | n/a | no settings |
| 24 | "색깔이 구분이 안 감" | colours distinguishable | pass | words + colour, contrast gate |
| 25 | "색 조화가 안 예쁨" | — | n/a | judged in C |
| 26 | link named after destination ("chefskiss에서 보기") | link label = destination | pass | sources show host |
| 27 | "공유하기" plain names | plain button names | pass | .txt로 저장 / 인쇄 / 지우기 / 가리기 / 되돌리기 |
| 28 | title/home goes back home | way back to the top | fail, justified (sev 1) | one page, TOC at top; a "맨 위로" per section would add 5 duplicate labels (item 19) |
| 29 | portal login link visible | — | n/a | no login |
| 30 | too many categories → ~4 + 기타 | category count | pass | 5 stages are distinct time phases, none rare or similar ("비슷하면 넣지 말고") |
| 31 | sections feel disconnected; depth unclear | flow and depth visible | pass | numbered TOC = h2 = tabs, progress line, "다음 시점 →" button |
| 32 | "왼쪽 탭은 없는 게 나을 거 같대" | no left side tab | pass | none; item 14 solved without a sidebar on purpose |
| 33 | 시간표 기능 / 에타·학교 앱 | — | n/a | other site's feature wishes |
