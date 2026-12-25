# B6 Stanford Web Credibility — items (source fetched 2026-12-25: https://credibility.stanford.edu/guidelines/index.html — Fogg, B.J. (2002) "Stanford Guidelines for Web Credibility", 4,500+ people)
Format: result · # guideline · question · evidence. Before 7/14 (50%) → after 13/14 (93%), 0 n/a.
Next action (L2): re-score only 3a after asking the user (expert review?); replacing lawtalk links with primary sources (판결문·법률신문) would strengthen 3b.

pass · 1a verify · every claim has a source link · 46 source URLs (docs/data.js sources), every case/pair links its source; tools/link_check.sh 46/46 = 200
fail→fixed · 1b verify · reader can tell what kind of source it is · no label → chip 공식 16 / 언론 18 / 변호사 해설 12 (app.js kind(), index.html 출처 intro legend)
fail→fixed · 2 real organization · who stands behind the site is shown · nothing → footer "개인이 만든 무료 도구예요" + public code on GitHub (index.html footer); physical address withheld (privacy of a private person)
fail (justified) · 3a expertise · credentials of authors/reviewers shown · no expert has reviewed; inventing credentials is forbidden → content attributes every claim to official/legal sources instead; ask user
fail→fixed · 3b expertise · no links to low-credibility sites · 12 links are lawtalk.co.kr (lawyer marketing platform) → labelled "변호사 해설 … 광고 성격이 있을 수 있어요"
fail→fixed · 4 honest people · real, trustworthy people behind it · nothing → "개인이 만든 무료 도구, 광고·후원 없음"; no photo/bio (privacy)
fail→fixed · 5 contact · easy to contact · none → footer "GitHub 이슈 (새 창)" link; e-mail/phone not published (사용자 확인: commit e-mail)
pass · 6 professional look · fits purpose · B1 98%, B2 100%, B3 98%, B4 100%, B5 98%; C judged later
pass · 7 easy and useful · B2 Nielsen 100%, keyboard 163/163, Lighthouse a11y 100
fail→fixed · 8 updated · shows recent update/review · only "2026-12 기준" in 출처 → footer "마지막 확인 <time>2026-12-25</time> (출처 링크 46개 모두 열림)"
pass · 9 restraint · no ads, pop-ups, sponsored content · none (only a confirm() before deleting memo)
pass · 10a errors · no typos · script: double spaces/repeated words/stray punctuation → 0 real hits (data.js 226–231 gaps are inline URLs)
pass · 10b errors · no broken links · link_check.sh 46/46 = 200 (2026-12-25)
pass · 10c errors · site up · live URL 200 (2026-12-25)
