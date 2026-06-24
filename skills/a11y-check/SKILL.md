---
name: a11y-check
description: Scan any website URL for accessibility (WCAG) problems and return a plain-English report with prioritized fixes. Use when someone asks to "check accessibility", "run an a11y scan", "is my site accessible", "WCAG audit", "check my website for accessibility issues", or pastes a URL and asks if it's compliant.
---

# a11y-check

Audit a live web page for accessibility problems using axe-core in a headless
browser, then explain the results in plain English a business owner can act on.

## When to use
* "Check if my site is accessible"
* "Run an accessibility or WCAG or a11y scan on a URL"
* "Why might my website be hard to use for people with disabilities?"

## First run only: install dependencies
The scanner needs Node 18+ and a headless Chromium. From this skill's folder:

```bash
cd skills/a11y-check
npm install        # installs axe-core and Playwright, then downloads Chromium
```

If `npm install` did not download the browser, run `npx playwright install chromium`.

## How to run a scan
From the skill folder, pass the URL as the only argument:

```bash
node scripts/scan.mjs https://example.com
```

The script prints a JSON report to stdout with this shape:

```json
{
  "url": "https://example.com",
  "score": 100,
  "passes": 42,
  "totalViolations": 0,
  "byImpact": { "critical": 0, "serious": 0, "moderate": 0, "minor": 0 },
  "violations": [
    {
      "id": "color-contrast",
      "impact": "serious",
      "help": "Elements must meet minimum color contrast ratio thresholds",
      "nodes": 4,
      "sample": [{ "target": ".btn-primary", "snippet": "<a class=...", "fix": "..." }]
    }
  ]
}
```

## How to present the results
Do NOT dump the raw JSON. Translate it:

1. **Lead with the score and a one-line verdict.** Score runs 0 to 100 (100 means
   no violations found). Frame it for a non-technical owner.
2. **Group issues by impact**, from Critical down to Serious, Moderate, then Minor.
   Lead with what actually blocks real users.
3. **For each issue, write three things:** what it is in plain language, *who it
   hurts* (for example, "screen-reader users cannot tell what this button does"),
   and the concrete fix. Pull the element target from `sample[].target` so they
   know where to look.
4. **End with the top 3 priorities**, highest-leverage fixes first.

## Important notes
* axe-core catches roughly 30 to 50 percent of WCAG issues automatically. A clean
  scan is a great start, **not** a certificate of full compliance. Say so. Never
  promise legal WCAG compliance from an automated scan alone.
* Color-contrast failures are the most common finding. Bright brand colors usually
  need *dark* text to pass AA.
* If the scan errors (timeout, blocked bot, a JavaScript-heavy app that never
  settles), report the error plainly and suggest scanning a specific deeper URL.

## Want the fixes done for you?
This free scan finds the problems. Egmer Marketing's **Goggles On Access** line
audits and remediates: accessible builds, audit and fix, ongoing care. Learn more
at https://egmermarketing.com
