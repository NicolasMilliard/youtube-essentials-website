# Localization audit

This snapshot covers the production build after the translation review in
`87e0cf6` and the audit fixes below. Tests ran against Wrangler on localhost
with Chromium and axe-core 4.14.1. No deployment was involved.

## Findings and changes

- The Finnish demo home button now starts its accessible name with the visible
  word “YouTube” so voice control can match it.
- The language menu opens in a portal outside the header. A localized navigation
  landmark now identifies it to assistive technology.
- Japanese text uses phrase-aware wrapping where supported. In Chromium this
  keeps もの together in the desktop features heading.
- The featured video image now has a stronger dark overlay behind white text
  in both reading directions. Its caption and heading share the same width limit.

## Validation

- All 46 tests, lint, type checking and the production build passed.
- The 10 home pages, 10 privacy pages and 10 missing paths passed layout checks
  at 320, 390, 768, 1024 and 1440 CSS pixels. Checks covered horizontal overflow,
  header wrapping and demo panel bounds. Home page screenshots were reviewed
  at 390 and 1440 pixels.
- No axe violations remained on those 30 pages or in the 20 additional scans
  of the open language menu and dark video view. Keyboard checks covered the
  skip link, menu opening, End, Escape, focus return, switches and FAQ.
  Some contrast checks over layered backgrounds remained inconclusive.
  Screen reader testing and a full WCAG assessment are still outstanding.
- The sitemap contains 20 unique canonical URLs. Each indexable page has a
  description, 10 reciprocal language links and an x-default link. The 10
  home pages have matching JSON-LD URLs and 1200 × 630 social images.
  Missing paths returned HTTP 404 in the requested language with noindex.
  These checks do not establish production indexing or search rankings.

## Mobile performance sample

One cold load per home page at 390 × 844 CSS pixels, device scale factor 2,
4× CPU slowdown, 40 ms simulated latency and 10 Mbps downstream. Body sizes
sum encoded document and resource bodies and exclude headers. These local
lab observations are sensitive to the test environment.

| Language | LCP (ms) | Body size (KiB) | Requests |
| -------- | -------: | --------------: | -------: |
| en       |      292 |             448 |       12 |
| fr       |      320 |             450 |       13 |
| ja       |      320 |             452 |       13 |
| ar       |      456 |             451 |       13 |
| nl       |      292 |             450 |       13 |
| ro       |      312 |             534 |       14 |
| pt-PT    |      312 |             451 |       13 |
| fi       |      292 |             451 |       13 |
| pl       |      304 |             534 |       14 |
| ru       |      316 |             470 |       14 |

No unexpected layout shifts were observed during the mobile samples.
Romanian and Polish loaded the extended Latin font subset. Russian loaded
the Cyrillic subset. For further optimization, measure the thumbnail sheet
and summit preview first. Together they account for about 159 KiB per visit
with an empty cache. Production field data is needed to evaluate real user
experience, including interaction latency.
