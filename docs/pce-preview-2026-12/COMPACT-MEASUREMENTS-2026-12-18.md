# PCE — Compact headings + section scaling: measurements (preview, 2026-12-18)

Brief: `docs/PCE_COMPACT_HEADINGS_BRIEF_2026-12-18.md` — owner correction applied
(one-line NOT required, NO heading shortening, balanced wrap only, zero texts touched).

## Tokens (before → after)
- section padding: `clamp(4.5rem,9vw,7.5rem)` → `clamp(2.25rem,4.5vw,3.5rem)` (single token, all sections; hero top padding kept for fixed-header clearance, hero bottom 4.5rem → 3rem)
- h2: size `clamp(2rem,4.2vw,3.3rem)` → `clamp(1.9rem,3.8vw,3rem)`; cap `max-width:22ch` → `38ch`; added `text-wrap:balance`; margin-bottom `1rem` → `.75rem`; `.final h2` cap `20ch` → `38ch`
- `.k` margin-bottom `1.2rem` → `.7rem`; `.lead` margin-bottom `2rem` → `1rem`; `.final .lead` `2.2rem` → `1.25rem`
- Card paddings cut ~25–40%: pack 2.2×2rem → 1.4×1.3rem; ang 1.8×1.6 → 1.2×1.1rem; stage 1.5 → 1.25rem; io-box 2 → 1.35rem; bigp-card 1.6 → 1.2rem; sample-card 1.4 → 1.1rem; form clamp-max 2.5 → 1.75rem
- Grid gaps 1.25rem → .9rem (packs/angles/steps/reels/cases/samples/bigp-grid); block top margins: angles/steps/io 3rem → 1.5rem; cases/samples 2.5rem → 1.4rem; bigp-grid 2.2rem → 1.3rem; vision-note 2.4rem → 1.2rem; softcta 2rem → 1.4rem; knote 2rem → 1.1rem; form margin-top 2rem → 1.4rem; why-points margin/padding reduced proportionally

## Total page height (scrollHeight)
| Width | Before | After | Change |
|---|---|---|---|
| 1280 (cw 1265) | 19,696 | 16,023 | −3,673 (−18.6%) |
| 375 (cw 375) | 32,318 | 29,806 | −2,512 (−7.8%) |

Note: the ~25% target was not reached without touching media heights or Arabic text line-height (both would harm readability/evidence weight). The padding component itself was cut ~50%. Deepening further is possible on owner/Ghost word (e.g. token min 2.25rem → 1.75rem), at the cost of a tighter page.

## h2 lines (before → after)
| Heading | 1280 before | 1280 after | 375 before | 375 after |
|---|---|---|---|---|
| مراحل (stages) | 2 | 1 | 2 | 2 |
| الرندرات جاهزة. المبيعات ما تنتظر | 2 (يتيم «تنتظر») | 1 | 2 (يتيم «تنتظر») | 2 balanced |
| ترسل ما لديك… | 2 | 1 | 2 | 2 |
| ثماني زوايا… | 2 | 1 | 2 | 2 |
| نسيم الحرم… | 2 | 1 | 2 | 2 |
| أعمال أنتجناها… | 2 | 1 | 2 | 2 |
| من الملف إلى الإطلاق… | 2 | 1 | 2 | 2 |
| ثلاث باقات… | 2 | 1 | 2 | 2 |
| باكيج إطلاق متكامل… (VIP) | 3 | 2 balanced | 4 | 4 |
| نفهم السوق السعودي… | 2 | 1 | 2 | 2 |
| دراسات حالة… | 2 | 1 | 2 | 2 |
| شورتس من أعمال Graphics House | 2 | 1 | 2 | 2 |
| تحتاج أكثر من محتوى؟ | 1 | 1 | 1 | 1 |
| أرسل لنا مشروعك | 1 | 1 | 1 | 1 |
| قبل أن تقرر | 1 | 1 | 1 | 1 |
| جاهز نحوّل موادّك؟… (final) | 3 | 2 balanced | 3 | 3 balanced |

Orphan check (word-rect grouping at 375): no single-word last line in any h2; problem heading last line is now «المبيعات ما تنتظر». At 1280 every main heading is 1 line except VIP and final (2 balanced lines).

## Screenshots
Before: `compact-before-problem-1280.jpg`, `compact-before-problem-375.jpg` (orphan «تنتظر» visible).
After: `compact-after-problem-1280.jpg`, `compact-after-angles-1280.jpg`, `compact-after-packages-1280.jpg`, `compact-after-vip-1280.jpg`, `compact-after-final-1280.jpg`, `compact-after-problem-375.jpg`, `compact-after-packages-375.jpg`, `compact-after-final-375.jpg`.

## Guards
Zero texts touched (tag-stripped text equality per file, asserted in edit script); prices 2,400 / 7,900 / 11,900 exactly once per amount per language; JODC mentions 0; no horizontal overflow (scrollWidth == clientWidth at 1280 and 375); buttons/touch targets unchanged. AI-writing-check: لا نصوص ممسوسة في هذا البريف إطلاقًا — الحكم لا تغيير نصي (غير ظاهرة بالتعريف).
