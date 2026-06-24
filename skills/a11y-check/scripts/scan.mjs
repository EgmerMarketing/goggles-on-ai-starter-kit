#!/usr/bin/env node
// a11y-check scanner: runs axe-core against a live URL in headless Chromium
// and prints a structured JSON report for Claude to translate into plain English.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const raw = process.argv[2];
if (!raw) {
  console.error('Usage: node scan.mjs <url>');
  process.exit(1);
}
const target = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

// Weight each violation by impact when scoring, so one critical issue hurts
// more than a dozen minor ones. Mirrors how the Egmer scanner SaaS scores.
const IMPACT_WEIGHT = { critical: 10, serious: 6, moderate: 3, minor: 1 };

const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(target, { waitUntil: 'load', timeout: 45000 });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    description: v.description,
    helpUrl: v.helpUrl,
    nodes: v.nodes.length,
    sample: v.nodes.slice(0, 3).map((n) => ({
      target: n.target.join(' '),
      snippet: (n.html || '').slice(0, 200),
      fix: n.failureSummary,
    })),
  }));

  const penalty = violations.reduce(
    (sum, v) => sum + (IMPACT_WEIGHT[v.impact] || 1) * v.nodes,
    0
  );
  const score = Math.max(0, 100 - penalty);

  const byImpact = violations.reduce((acc, v) => {
    acc[v.impact] = (acc[v.impact] || 0) + 1;
    return acc;
  }, {});

  console.log(
    JSON.stringify(
      {
        url: target,
        score,
        passes: results.passes.length,
        totalViolations: violations.length,
        byImpact,
        violations,
      },
      null,
      2
    )
  );
} catch (err) {
  console.error(JSON.stringify({ error: String(err && err.message || err) }));
  process.exitCode = 1;
} finally {
  await browser.close();
}
