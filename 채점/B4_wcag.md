# B4 WCAG 2.2 A + AA — items (source: https://www.w3.org/WAI/WCAG22/quickref/?levels=aaa, fetched 2026-12-25; 56 SC, 4.1.1 obsolete in 2.2)
Format: result · SC · evidence. Scripted ones are in tools/score_gates.py (gates_last.txt). Before 32/37 (86%) → after 37/37 (100%), 19 n/a.

pass · 1.1.1 Non-text content · only image is icon.svg (favicon); "↔" is text
n/a · 1.2.1–1.2.5 media (5) · no audio/video
fail→fixed (sev 1) · 1.3.1 Info and relationships · toggle groups all named "대조 결과", not tied to their card/question; now aria-labelledby h3 / question span (app.js:70)
pass · 1.3.2 Meaningful sequence · one column, DOM order = visual order
pass · 1.3.3 Sensory characteristics · no "위/아래/오른쪽" instructions (grep 0); "↓" sits on a link that says where
pass · 1.3.4 Orientation · no orientation lock
n/a · 1.3.5 Identify input purpose · only a free-text memo, no personal-data fields
fail→fixed (sev 2) · 1.4.1 Use of colour · scenario answers right/wrong shown only by red text; now "맞혔어요/틀렸어요/고르지 않았어요" word first (app.js:188)
n/a · 1.4.2 Audio control
pass · 1.4.3 Contrast · tools/contrast.py + axe 0
fail→fixed (sev 2) · 1.4.4 Resize text · body font in px ignored the browser font-size setting (gate: 16→16px); now 1rem → 16→32px, no clipping at 320/1280 (style.css:18)
pass · 1.4.5 Images of text · none
pass · 1.4.10 Reflow · width gate 320 scrollWidth 320
pass · 1.4.11 Non-text contrast · button/textarea edge 3.72–3.88 light, 3.84–4.22 dark; focus ring 6.17 / 8.8
pass · 1.4.12 Text spacing · new gate: WCAG spacing values injected, 320/1280 no overflow or clipping
n/a · 1.4.13 Content on hover/focus · no tooltips or hover content
pass · 2.1.1 Keyboard · keyboard gate 161/161
pass · 2.1.2 No keyboard trap · Tab walk passes the textarea and leaves the page
pass · 2.1.4 Character key shortcuts · none (arrows/Home/End only on a focused tab)
pass · 2.2.1 Timing adjustable · no time limits (boot.js 3 s is a layout fallback, not a limit)
n/a · 2.2.2 Pause, stop, hide · nothing moves or updates by itself
pass · 2.3.1 Three flashes · no flashing
pass · 2.4.1 Bypass blocks · "본문으로" skip link, visible on focus
pass · 2.4.2 Page titled · "전세 대조 도우미"
pass · 2.4.3 Focus order · 가리기 → 되돌리기 → back to memo; DOM order. Extra bug found here: #case-N in the URL did not open the card on load → fixed (openHash, app.js:201; new gate)
fail→fixed (sev 1) · 2.4.4 Link purpose · "메모에 적었어요 ↓" link and "사례 3" link; now "메모장 보기 ↓" and "사례 3. <제목>" (app.js:124,192)
n/a · 2.4.5 Multiple ways · single page (TOC exists anyway)
pass · 2.4.6 Headings and labels · numbered h2, h3 per pair; group names fixed under 1.3.1; "메모에 적기" now aria-describedby its pair title
pass · 2.4.7 Focus visible · gate 0 without ring
pass · 2.4.11 Focus not obscured · no fixed/sticky elements (script count 0)
n/a · 2.5.1 Pointer gestures · n/a · 2.5.4 Motion actuation · n/a · 2.5.7 Dragging · none (textarea resize is the browser's own)
pass · 2.5.2 Pointer cancellation · click (up) events only
pass · 2.5.3 Label in name · all buttons named by their visible text; describedby adds context without renaming
pass · 2.5.8 Target size · gate 0 under 24px (44px on coarse pointers)
pass · 3.1.1 Language of page · lang="ko"
pass · 3.1.2 Language of parts · no foreign passages; host names translate="no"
pass · 3.2.1 On focus · focus changes nothing
pass · 3.2.2 On input · toggles and tabs change only their own panel (ARIA tabs pattern)
n/a · 3.2.3 Consistent navigation · single page
pass · 3.2.4 Consistent identification · same labels for same actions (B3 P31)
n/a · 3.2.6 Consistent help · single page (help line in footer)
pass · 3.3.1 Error identification · secret-number warning in text, role=alert, names kind + count
pass · 3.3.2 Labels or instructions · memo label + instruction paragraph + example placeholder
pass · 3.3.3 Error suggestion · warning offers 가리기 with undo
n/a · 3.3.4 Error prevention (legal/financial) · nothing is submitted (delete has a confirm anyway)
n/a · 3.3.7 Redundant entry · no multi-step input ("메모에 적기" pre-fills)
n/a · 3.3.8 Accessible authentication · no login
n/a · 4.1.1 Parsing · obsolete in WCAG 2.2
pass · 4.1.2 Name, role, value · aria-pressed toggles, ARIA tabs, native details
fail→fixed (sev 2) · 4.1.3 Status messages · scenario score lived in a hidden aria-live box (shown after filling → often not announced); undo text not read when focus moved to 되돌리기. Now an always-present role=status line (app.js:181) and aria-describedby on 되돌리기 (index.html:72)

Next: B5 KRDS (fetch krds.go.kr once → 채점/B5_krds.md).
