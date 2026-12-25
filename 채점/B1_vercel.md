# B1 Vercel Web Interface Guidelines — 채점
Source: https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/README.md (fetched 2026-12-25, 131 rules).
Format: `verdict · rule · evidence`. Only rules that can apply are scored; the rest are n/a in one line at the end.
Scored round 1 (2026-12-25), after fixes in the same round.

## Interactions
pass · Keyboard works everywhere · gate keyboard 160/160; stage tabs now follow ARIA tabs (roving tabindex, ←/→/Home/End) app.js showStage
pass · Clear focus · gate: 0 controls without ring; style.css `:focus-visible` outline 3px
pass · Manage focus · no modal/trap; "메모에 적기" moves focus to the memo on purpose (addToMemo)
pass · Hit targets ≥24 / 44 mobile · gate 0 small; `@media (pointer: coarse) button {min-height:44px}` added
pass · Mobile input ≥16px · textarea `font: inherit` = 16px
pass · Respect zoom · viewport meta has no maximum-scale/user-scalable
pass · Don't block paste · no paste handler
pass · URL as state / Deep-link everything · stage tab → `#stage-N` (replaceState), case → `#case-N` opens its details; marks stay in memory by design (no storage rule)
pass · Confirm destructive actions · 지우기 now asks confirm() when the memo has text
pass · touch-action: manipulation · style.css buttons/summary/a
pass · Tap highlight follows design · `-webkit-tap-highlight-color: transparent` + focus ring
pass · Forgiving interactions / No dead zones · whole toggle buttons clickable, summaries full-width
pass · Scroll positions persist · plain document, browser default
pass · Links are links · all navigation is `<a href>`
pass · Announce async updates · memo warning role=alert; scenario result now aria-live=polite
## Layout
pass · Deliberate alignment · single 860px column, 16px gutters (.wrap)
pass · Responsive coverage · gate widths 320/360/768/1280 no overflow
pass · Respect safe areas · no viewport-fit=cover, so the browser keeps insets
pass · No excessive scrollbars · gate scrollWidth = viewport
pass · Let the browser size things · flex/flow only, no JS measuring
## Content
pass · Inline help first · explanations inline in each card, no tooltips
pass · Accurate page title · single page, `<title>전세 대조 도우미</title>`
pass · No dead ends · scenario result links to 실제 사례; footer gives 132 / 전세피해지원센터
pass · All states designed · empty memo prints "(메모 없음)"; result hidden until asked
pass · Typographic quotes · build_data.py + scenarios.json now emit “ ” (0 straight quotes left in data.js)
pass · Avoid widows/orphans · `word-break: keep-all` + `text-wrap: pretty`
pass · Tabular numbers · `.num, .score { tabular-nums }`
pass · Redundant status cues · toggles keep text 맞음/다름/모름 + aria-pressed; results say 정답/내 답 in words
pass · Ellipsis character · 0 "..." in docs/
pass · Anchored headings · `scroll-margin-top` on section/details/h2
pass · Resilient to long content · `overflow-wrap: anywhere`, gate widths
pass · Locale-aware formats · Korean dates/amounts as in sources
pass · Shield verbatim content · URL-text links get translate="no"
pass · Accessible content / Semantics before ARIA · axe 0 light+dark; native button/a/label/table/details
pass · Headings & skip link · h1→h2→h3→h4, `.skip` 본문으로
## Forms
pass · Labels everywhere / Label activation · `<label for="memo-text">`
pass · Spellcheck selectively · memo spellcheck=false (may hold numbers)
pass · Placeholders end with ellipsis · placeholder now ends “…”
pass · Placeholder is an example · "[잔금 당일] 등기부 을구 ↔ …"
pass · Unsaved changes · beforeunload when memo/marks dirty
pass · No password-manager trigger · autocomplete=off
## Performance
pass · Throttle when profiling · Lighthouse mobile (simulated 4G + 4× CPU) perf 100
pass · Minimize layout work · one render pass; main hidden until drawn (boot.js) → CLS 0
pass · Device/browser matrix (Safari) · WebKit 27.2 run in score_gates.py at 360/1280: no errors, no overflow, tab click works
## Design
fail(justified) · Layered shadows · flat bordered cards on purpose: print-friendly document tool, shadows add nothing in print/dark; kept
pass · Crisp borders · 1px --line borders, controls 3:1 --edge
pass · Nested radii · card 12px ⊃ button 8px
pass · Hue consistency · neutral warm greys throughout
pass · Minimum contrast (APCA) · contrast.py now gates APCA Lc (body ≥75, small/secondary ≥60, borders ≥15); dark muted/accent/no lightened (were Lc 49–58)
pass · Interactions increase contrast · button:hover border → --fg; primary hover brightness
pass · theme-color · light/dark meta added
pass · color-scheme · `:root { color-scheme: light dark }`
## Copywriting (general part)
pass · Active voice / second person / action-oriented · 해요체 imperatives ("맞춰 보세요")
pass · Clear & concise · one-sentence intros per section
pass · Positive language; errors guide the exit · memo warning offers 가리기
pass · Use numerals for counts · "5개 중 3개"
pass · Avoid ambiguity · button labels say the result ("내 기기에 .txt로 저장")

n/a: hydration, loading buttons/durations, optimistic updates, menu ellipsis, tooltips, overscroll/rubber-band, autofocus (several inputs), drag/gestures, shortcuts, all animation rules (no motion), optical alignment & lockups (judged in C), skeletons, icons, language detection, media, nbsp units (Korean norm), all submit/enter/select/2FA/trim rules (no form), re-renders, latency budgets, large lists, images, preconnect/fonts (system fonts, no outside requests), workers, video, charts, text transforms, gradients, Title Case, "&".
