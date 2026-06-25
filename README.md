# Goggles On AI Starter Kit

A grab-and-go pack of **Claude Code skills** for running a small business with AI.
Clone it, drop the skills in, and get a real result in under five minutes.

Brought to you by [Egmer Marketing](https://egmermarketing.com) and the
**Goggles On AI** community.

## What's inside

| Skill | What it does | Status |
|-------|--------------|--------|
| `a11y-check` | Scan any website URL for accessibility (WCAG) problems and get a plain-English report with prioritized fixes. | Ready |
| `review-reply` | Turn any customer review into 3 ready-to-post reply drafts. Handles 5-star raves and angry 1-star reviews alike. No setup. | Ready |
| `gmb-audit` | Audit a Google Business Profile against local-ranking factors and get a scored, prioritized fix list. No setup. | Ready |
| `gmb-posts` | Write a month of ready-to-paste Google Business Profile posts (updates, offers, events) for a local business. No setup. | Ready |

> This kit grows. Star the repo and check back as new skills drop.

## Quickstart (60 seconds)

You will need [Claude Code](https://claude.com/claude-code) installed.

**1. Clone the kit**
```bash
git clone https://github.com/EgmerMarketing/goggles-on-ai-starter-kit.git
cd goggles-on-ai-starter-kit
```

**2. Install the skills** (copies them into your Claude Code skills folder)
```bash
./install.sh
```
Prefer to do it by hand? Copy any folder from `skills/` into `~/.claude/skills/`.

**3. Use it.** Open Claude Code and just ask:
```
Run an accessibility check on https://example.com
```
Claude finds the `a11y-check` skill and takes it from there.

## What is a "skill"?

A skill is a folder with a `SKILL.md` file that teaches Claude Code a repeatable
job: when to use it, what to run, and how to present the result. You do not call
it directly. You ask in plain English and Claude picks the right one. Open any
`SKILL.md` in `skills/` to see exactly how it works (and to learn to write your
own).

## Notes per skill

Some skills have a one-time setup. For example, `a11y-check` installs a headless
browser on first run. Each skill's `SKILL.md` spells out its own requirements.

## Want the work done for you?

These skills find the problems. [Egmer Marketing](https://egmermarketing.com)
fixes them: websites, local SEO, accessibility, and AI systems for small
businesses.

**Goggles On, Let's Ride!**

## License

MIT. Use it, fork it, ship it. See [LICENSE](LICENSE).
