# B2 Nielsen 10 heuristics — items (source fetched 2026-12-25)
Source: https://www.nngroup.com/articles/ten-usability-heuristics/ (last reviewed 2024-01-30). Format: result · item · evidence. Severity 0–4 on fixed fails.

## 1 Visibility of system status
pass · Current state shown before consequential action · tab aria-selected + accent fill; toggles aria-pressed colour (style.css .tg rules)
pass (fixed, sev 2) · Feedback for "메모에 적기" · was: silent jump to memo (focus); now stays in place, shows "메모에 적었어요 ↓" link, aria-live (app.js pair-actions)
pass (fixed, sev 2) · Progress within a stage · new "8쌍 중 N쌍 확인했어요" role=status line, updates on pick/unpick
pass · Scenario result · "N개 중 M개 맞혔어요" + per-item answer, aria-live (app.js reveal)
pass · Privacy state always visible · header notice "아무것도 저장하거나 보내지 않아요"
## 2 Match with the real world
pass · Plain Korean, 해요체, user's terms (맞음/다름/모름, 잔금, 입주)
pass · Logical order = real timeline · stages 계약 전→계약→잔금→입주→계약 중
fail · Registry jargon (갑구/을구, 처리현황) not explained in words · sev 1 → next: one-line glossary in "서류 떼는 곳" from 인터넷등기소 guide (sourced, no new claims)
pass · Natural mapping · pairs written "A ↔ B", same as laying two papers side by side
## 3 User control and freedom
pass (fixed, sev 2) · Undo for mask · "되돌리기" appears after 가리기; hides once user types (browser-tested)
pass (fixed, sev 1) · Un-pick a toggle · pressing the picked one again clears it (browser-tested)
pass · Clear asks first · confirm "되돌릴 수 없어요" (app.js memo-clear)
pass · Leaving with notes · beforeunload warning when memo/toggles used
pass · Scenario retry · change answers and press 정답 보기 again
## 4 Consistency and standards
pass · Same three labels everywhere (stage pairs + scenarios)
pass · Platform conventions · native buttons/details/textarea, ARIA tabs with arrow keys, links open new tab with rel
pass · One accent colour = action/selection only
## 5 Error prevention
pass · Sensitive-number detector warns while typing + one-click mask (findSecrets, unit-tested)
pass · Confirm before destructive clear; beforeunload
pass · No form/submit at all → no input errors possible beyond memo
## 6 Recognition rather than recall
pass · Each card shows what/where/if different/todo — no need to remember earlier sections
pass · Memo line auto-filled with stage + pair + pick
pass · Scenario documents shown as tables next to the questions
## 7 Flexibility and efficiency
pass · Deep links #stage-N / #case-N; TOC; skip link; arrow/Home/End on tabs
n/a · Personalisation/customisation · would need storage (fixed decision: none)
## 8 Aesthetic and minimalist design
pass · One-column, cards, no decoration; details collapse secondary lists
pass · Disclaimer repeated in footer only together with the 132 contact (adds value)
## 9 Recognise, diagnose, recover from errors
pass · Memo warning: plain words, says which kind and count, offers the fix (가리기)
pass · Scenario wrong answers: shows correct answer + reason + link to real case
## 10 Help and documentation
pass · Help in context: "어디서 떼나" per pair, "서류 떼는 곳" list with links
pass · Where to ask: 대한법률구조공단 132, 전세피해지원센터 in footer
pass · Steps are concrete: "할 일" per pair

Score: 30 pass / 1 fail / 1 n/a = 96.8%. Next: fix H2 glossary (sourced) → then B3 Shneiderman (lowest unscored).
