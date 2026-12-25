# B3 Shneiderman 8 golden rules + screen rules — items (source: ~/kitbag/4_디자인/UI원칙/ 01,03,04,05,07,08,11; read 2026-12-25)
Book: Shneiderman & Plaisant, Designing the User Interface 4th ed. (summary files, page numbers there). Format: result · item · evidence.

## Golden rules (01)
pass · G1 consistency · same 4 dt labels on every pair card (app.js showStage), same 맞음/다름/모름 everywhere
pass · G2 diverse users · first-timers: lead + "어디서 떼나"; experts: #stage-N/#case-N deep links, arrow keys on tabs
pass · G3 feedback · progress line, "메모에 적었어요 ↓", scenario score (see B2 H1)
pass · G4 closure · "이 시점은 다 봤어요." when all pairs picked; scenario "N개 중 M개"
pass · G5 error prevention · secret-number detector + 가리기; confirm on 지우기
pass · G6 undo · mask 되돌리기, toggle un-pick
pass · G7 user in control · nothing moves by itself; no auto-advance between stages
pass · G8 short-term memory · ≤8 pairs per stage; each card self-contained
## Screen layout (03)
pass · P6① term dictionary · same names for documents; registry terms now defined in "서류 떼는 곳" (부동산등기법 제15조②)
pass · P6② left-aligned text, clear labels · style.css (no centred body text)
pass · P6③ no recall across screens · card repeats where/what/todo
pass · P6④ shown format = entered format · memo line copies the card's pair text
n/a · P6⑤ user-changeable order · fixed real-life timeline is the point
pass · P7 only helpful data · no badges/counters beyond the progress line
pass · P8/P9 grouping by space and boxes · cards, details
pass · P11 6–15 groups aligned · 5 sections, one column
pass · P12 clear boxes, orderly alignment · card border + 12px gap, screenshot R3_후_1280
pass · P14 fixed positions · each card: h3 → 4 dt → actions, same order
pass · P15 every screen starts with a title · h1, numbered h2 per section
pass · P16 directly usable · dates YYYY-MM-DD, no calculation needed
pass · P17 show position in steps · tabs numbered 1–5 + "8쌍 중 N쌍"
pass · P18 top-to-bottom flow · read → compare → note → save
## Words and labels (04)
pass · P21 clear, distinct categories · 5 stage names are real moments
fail→fixed (sev 1) · P24 position by number in menus · TOC had no numbers while h2 had "1."–"5."; now "1. 시점별 대조" … (index.html toc)
fail→fixed (sev 1) · P25 link text = destination title · TOC "연습" → h2 "연습 시나리오", "다 맞아도 당한 사례" → "서류가 다 맞아도…"; now identical
pass · P26 short, keyword first · buttons 1–3 words
pass · P28 messages specific, say what to do · memo warning names kind+count, offers 가리기
pass · P29 no "I/me" · grep 저는/제가: 0
pass · P30 short positive sentences · 해요체, short
pass · P31 same verb for same action · 적기/적었어요, 가리기/되돌리기, 지우기
pass · P32 no unknown labels/icons · only symbol "↔", explained by "두 서류를 나란히"
fail→fixed (sev 1) · P33 link text names destination · law links were "출처 출처", case links "[1] [2]"; now host names "출처: newsis.com lawtalk.co.kr" (app.js hostLink)
## Menus, tabs, order (05)
n/a · P34 grey out unavailable items · none unavailable
pass · P35 broad and shallow · depth 2 (section → stage tab)
fail (sev 0, justified) · P36 count beside category · count shown in the open tab's progress line, not on all 5 tabs: adding "(8)" to each tab makes the 360px tab block wrap to 4 rows
pass · P37 natural order · timeline
pass · P38 no adaptive menus · fixed order
pass · P42 not over-split · 5 tabs
## Small screens (07)
pass · P48 essential first · secondary lists in details
pass · P49 short labels on small screens · TOC wraps to 3 lines at 360 (screenshot)
pass · P51 long scroll split · stage tabs show 8 cards at a time; cases collapsed
## Emphasis, colour (08)
fail→fixed (sev 2) · P52 ≤4 sizes · was 10 font sizes (0.8/0.82/0.85/0.88/0.9/0.95/1/1.05/1.3/1.6rem); now 4: 0.875 (--small) / 1 / 1.25 / 1.6 rem (style.css :root)
pass · P53 animation only with meaning · none
pass · P54 size step ≥1.5× when size alone distinguishes · body/small also differ by colour (muted); h3/h4 by weight
pass · P55 ≤4 colours per screen · accent + green/red only on pressed toggles + warn yellow
pass · P56 consistent colour code · green=맞음, red=다름 everywhere
pass · P57 colour meaning written · toggles carry the word
pass · P58 not colour alone · text on every coloured state
pass · P59 contrast · APCA + WCAG gate (tools/contrast.py)
## First-use help (11)
pass · P76 do real work at once · stage cards usable without reading anything else
pass · P77 short, task-first · scenarios = practice on real tasks

Score: 49 pass / 1 fail (justified) / 2 n/a = 98% (before fixes 45/50 = 90%). Next: B4 WCAG 2.2 AA manual items (fetch quickref once, save item list to 채점/B4_wcag.md).
