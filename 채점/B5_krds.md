# B5 KRDS — items (sources fetched 2026-12-25: krds.go.kr component pages 02_02 식별자, 03_01 건너뛰기, 05_01 링크, 05_02 버튼, 09_02 텍스트 영역, component_summary, style_01, global_01; tokens: github.com/KRDS-uiux/krds-uiux tokens/transformed_tokens.json)
KRDS targets government/public bodies; for this private site it is a reference, not a requirement. Typography/layout detail pages were not readable (JS) → line-height, grid, breakpoints n/a.
Format: result · # area · rule · evidence. Before 37/48 (77%) → after 47/48 (98%), 12 n/a.

fail (justified) · 1 type · Pretendard GOV · system-ui stack (style.css body); fixed decision: no web fonts/CDN; bundled Korean font ≥ several hundred KB per weight → kept system fonts
fail→fixed · 2 type · Regular + Bold only · summary/caption/.score were 600 → 700
fail→fixed · 3 type · body 17px (1.7rem @10px root) · was 16px → 1.0625rem (style.css body)
pass · 4 type · min text ≈13px · smallest 0.875rem = 14px
pass · 5–6 type · heading scale · h1 25.6 / h2 20 / h3 16px ≈ KRDS medium/small/xsmall
pass · 7 type · letter-spacing 0 · none set
n/a · 8 type · line-height/grid · page not readable
pass · 9 type · survives largest text size · gate "1.4.4 user font 200%" no overflow 320/1280
pass · 10 color · text gray ≈ #1e2124 · --fg #1d1d1b
fail→fixed · 11 color · link default/visited tokens · no visited colour → --visited #5917b8 / dark #c4a7f2 (contrast.py checks 4.5:1)
pass · 12–13 color · AA contrast · contrast.py + axe 0 both themes
pass · 14 color · non-text 3:1 · edge 3.72–4.22, focus 6.17/8.8 (B4)
pass · 15 color · links not by colour alone · inline links underlined; TOC is navigation (allowed)
pass · 16 color · dark mode same ratios · prefers-color-scheme tokens, contrast.py dark
pass · 17 color · status text variants · --ok/--no pass 4.5:1
n/a · 18 layout · breakpoints/max width · not readable
fail→fixed · 19 layout · spacing scale (…8·10·12·16·20·24…) · card padding 14px off-scale → 16px
fail→fixed · 20 layout · heading gap 48 PC / 32 mobile · h2 40px → 48px, 32px ≤600px
pass · 21 layout · radius 0.2–1.2rem scale · 6/8/12px + pill
pass · 22 identity · private site must not use 정부 식별자 · none (grep 0)
pass · 23 identity · no masthead banner/gov logo · none
n/a · 24 header · search/main menu · one-page tool
pass · 25 footer · last element · footer is last visible element
fail→fixed · 26/35 footer · phone as tel: link · "132" plain text → tel:132 (index.html footer)
fail→fixed · 27 skip · label "본문 바로가기" · was "본문으로"
pass · 28 skip · single-screen exception · header has 5-link TOC + notice → skip link earns its place
pass · 29 skip · target excludes nav · #main after header nav
fail→fixed · 30 skip · ring inside (negative outline-offset) · .skip:focus outline-offset -3px
fail→fixed · 31 link · new-window links marked (icon + "새 창 열림") · target=_blank links had no sign → ↗ (CSS, alt "") + sr " (새 창)" (app.js ext())
fail→fixed · 32 link · different targets, different labels · cases 4, 7, 11 had two links both "lawtimes.co.kr" etc → numbered "(1)/(2)" (app.js hostLinks)
pass · 33 link · same size as text, underlined · yes
pass · 34 link · href present · all
pass · 36 link vs button · links go, buttons act · "메모장 보기 ↓" is a link to #memo; actions are buttons
pass · 37 button · 44px touch · pointer:coarse 44px, gate 0 small
pass · 38 button · verb labels · 가리기·되돌리기·인쇄·지우기·정답 보기·메모에 적기
pass · 39 button · no icon-only · none
pass · 40 button · one filled primary per area · one per scenario card / warn box; never two side by side (KRDS says per page — read as per task area)
pass · 41 button · same size in a group · all 40px/44px high
pass · 42 button · Tab/Enter/Space, default ring kept · keyboard gate 162/162, ring 3px
n/a · 43 button · double submit · nothing is sent
n/a · 44 button · size classes · one size
pass · 45 textarea · label · <label for=memo-text>
pass · 46 textarea · placeholder not the label/help · help text above in <p>
n/a · 47 textarea · max/remaining count · no limit
pass · 48 textarea · height to expected length, scroll · rows=10, resize vertical
pass · 49 textarea · paste not blocked · yes
pass · 50 personal info · explain/do not ask · page says not to enter 주민번호 etc; masking
pass · 51 disclosure · collapsed by default · details closed
pass · 52 tabs · mutually exclusive in one area · ARIA tabs
n/a · 53 accordion · none (details are separate)
pass · 54 critical alert at top · "법률 자문이 아니에요" notice at top
n/a · 55 toast · none
n/a · 56 breadcrumb/in-page nav · TOC enough on one page
n/a · 57 back to top · no KRDS rule
n/a · 58 쉬운 우리말 · no KRDS rule read (prose already plain, B2/B3)
n/a · 59 English loanwords · none used
pass · 60 date format · one format · ISO YYYY-MM-DD throughout data.js

Next action: B6 Stanford credibility — fetch https://credibility.stanford.edu/guidelines once, save items to 채점/B6_stanford.md, score.
