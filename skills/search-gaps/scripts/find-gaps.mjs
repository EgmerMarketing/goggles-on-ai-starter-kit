#!/usr/bin/env node
// search-gaps finder: reads the Queries.csv (and optionally Pages.csv) that
// Google Search Console gives you when you export the Performance report, then
// scores the queries where Google already shows your site but you have no page
// built for that exact search. Pure Node, no packages to install.
//
// Usage:
//   node find-gaps.mjs <Queries.csv> [Pages.csv] [options]
//
// Options:
//   --min-impressions=20   Ignore queries with fewer impressions than this.
//   --min-position=4       Ignore queries you already rank at or above (a low
//                          number means a high rank; position 1 is the top).
//   --max-position=30      Ignore queries ranking worse than this (Google barely
//                          associates you, so a new page is a long shot).
//   --brand="acme,acme co" Comma list of brand words to drop (people already
//                          searching your name are not a content gap).
//   --top=40               How many opportunities to return.
//
// Output: a JSON report on stdout. The SKILL.md tells Claude how to turn it into
// a plain-English shortlist for the owner.

const args = process.argv.slice(2);
const files = [];
const opts = {
  minImpressions: 20,
  minPosition: 4,
  maxPosition: 30,
  brand: [],
  top: 40,
};

for (const a of args) {
  if (a.startsWith('--min-impressions=')) opts.minImpressions = Number(a.split('=')[1]);
  else if (a.startsWith('--min-position=')) opts.minPosition = Number(a.split('=')[1]);
  else if (a.startsWith('--max-position=')) opts.maxPosition = Number(a.split('=')[1]);
  else if (a.startsWith('--top=')) opts.top = Number(a.split('=')[1]);
  else if (a.startsWith('--brand=')) {
    opts.brand = a
      .split('=')[1]
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
  } else files.push(a);
}

const queriesPath = files[0];
const pagesPath = files[1];

if (!queriesPath) {
  console.error('Usage: node find-gaps.mjs <Queries.csv> [Pages.csv] [options]');
  process.exit(1);
}

import { readFileSync } from 'node:fs';

// Minimal CSV parser that respects quoted fields (Search Console rarely quotes,
// but a query can contain a comma, so do it properly).
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c === '\r') { /* ignore */ }
    else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length > 1 || (r.length === 1 && r[0] !== ''));
}

function toNumber(v) {
  if (v == null) return 0;
  const n = parseFloat(String(v).replace('%', '').replace(/,/g, '').trim());
  return Number.isFinite(n) ? n : 0;
}

// Read a Search Console table. Column order is stable but header text varies by
// locale, so key off position: label, clicks, impressions, CTR, position.
function readTable(path) {
  const rows = parseCsv(readFileSync(path, 'utf8'));
  if (!rows.length) return [];
  const body = rows.slice(1); // drop header
  return body
    .map((r) => ({
      label: (r[0] || '').trim(),
      clicks: toNumber(r[1]),
      impressions: toNumber(r[2]),
      ctr: toNumber(r[3]),
      position: toNumber(r[4]),
    }))
    .filter((r) => r.label);
}

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'to', 'of', 'for', 'in', 'on', 'at', 'by',
  'with', 'my', 'your', 'is', 'are', 'how', 'what', 'best', 'near', 'me',
  'vs', 'you', 'i', 'do', 'does', 'can', 'get', 'this', 'that',
]);

function tokenize(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w));
}

// Pull meaningful words out of a page URL so we can guess whether an existing
// page already targets a query (a cannibalization risk) or not (a true gap).
function slugTokens(url) {
  try {
    const path = url.replace(/^https?:\/\/[^/]+/i, '');
    return tokenize(path.replace(/[/_-]+/g, ' '));
  } catch {
    return tokenize(url);
  }
}

const queries = readTable(queriesPath);
const pages = pagesPath ? readTable(pagesPath) : [];
const pageIndex = pages.map((p) => ({ url: p.label, tokens: new Set(slugTokens(p.label)) }));

function bestPageOverlap(queryTokens) {
  if (!pageIndex.length || !queryTokens.length) return { overlap: 0, url: null };
  let best = { overlap: 0, url: null };
  for (const p of pageIndex) {
    let hit = 0;
    for (const t of queryTokens) if (p.tokens.has(t)) hit++;
    const overlap = hit / queryTokens.length;
    if (overlap > best.overlap) best = { overlap, url: p.url };
  }
  return best;
}

function positionScore(pos) {
  if (pos <= 0) return 0.2;
  if (pos < opts.minPosition) return 0.3; // already ranking well, page likely exists
  if (pos <= 20) return 1.0; // page one and two: the sweet spot
  if (pos <= opts.maxPosition) return 0.6;
  return 0.2;
}

function isBrand(label) {
  if (!opts.brand.length) return false;
  const l = label.toLowerCase();
  return opts.brand.some((b) => b && l.includes(b));
}

const opportunities = [];
for (const q of queries) {
  if (q.impressions < opts.minImpressions) continue;
  if (q.position > opts.maxPosition || q.position <= 0) continue;
  if (isBrand(q.label)) continue;

  const tokens = tokenize(q.label);
  if (!tokens.length) continue;

  const { overlap, url } = bestPageOverlap(tokens);
  const wordCount = q.label.trim().split(/\s+/).length;

  const demandScore = Math.min(1, Math.log(q.impressions + 1) / Math.log(1000));
  const posScore = positionScore(q.position);
  const gapScore = 1 - overlap; // higher when no existing page matches
  const specificity = wordCount >= 3 ? 1 : wordCount === 2 ? 0.8 : 0.4;

  const score = Math.round(100 * demandScore * posScore * (0.4 + 0.6 * gapScore) * specificity);

  let verdict;
  if (overlap >= 0.6) verdict = 'existing page may already target this: check for cannibalization before writing a new one';
  else if (q.position >= opts.minPosition && q.position <= opts.maxPosition) verdict = 'gap: Google ranks you here with no dedicated page, likely deserves its own';
  else verdict = 'watch';

  opportunities.push({
    query: q.label,
    impressions: q.impressions,
    clicks: q.clicks,
    ctr: q.ctr,
    position: Math.round(q.position * 10) / 10,
    words: wordCount,
    bestExistingPage: url,
    pageOverlap: Math.round(overlap * 100) / 100,
    score,
    verdict,
  });
}

opportunities.sort((a, b) => b.score - a.score);

const report = {
  source: { queriesFile: queriesPath, pagesFile: pagesPath || null },
  settings: opts,
  totals: {
    queriesRead: queries.length,
    pagesRead: pages.length,
    opportunitiesFound: opportunities.length,
  },
  opportunities: opportunities.slice(0, opts.top),
};

console.log(JSON.stringify(report, null, 2));
