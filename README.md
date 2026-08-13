# Goggles On AI Starter Kit

**You are not installing AI tools. You are hiring your first employees.**

A blank AI chat box is not a business. A business has departments: someone who guards the brand, someone who writes the marketing, someone who answers the reviews, someone who works the front desk. This kit gives your small business those departments as free Claude Code skills, organized like an org chart.

Brought to you by [Egmer Marketing](https://egmermarketing.com) and the [Goggles On AI](https://www.skool.com/goggles-on-ai-5370) community.

## The Org Chart

```
                        YOU (the owner)
                              |
                        BRAND MANAGER
                       writes BRAND.md
                              |
        every desk below reads BRAND.md first
                              |
   +------------+------------+------------+------------+
   |            |            |            |            |
MARKETING    REVIEWS      FRONT        WEBSITE     FINANCE and
  DESK        DESK        DESK          DESK       LEGAL (official
                                                   plugins, below)
```

| Department | Skills | What they do |
|---|---|---|
| Brand Manager | `brand-manager` | Interviews you once, writes `BRAND.md`: your voice, your customers, your rules. Every other desk reads it before writing a word. |
| Marketing Desk | `marketing-desk`, `gmb-posts` | A week of content in one sitting (social posts, a Google Business Profile post, an email), plus a full month of ready-to-paste GBP posts. |
| Reviews Desk | `reviews-desk` | Paste in any customer review, get ready-to-post reply drafts. Handles the angry ones with the right temperature. Works with or without BRAND.md. |
| Front Desk | `front-desk` | Customer follow-ups, appointment reminders, thank-you notes, and win-back messages that sound like you, not like a robot. |
| Website Desk | `website-desk`, `a11y-check`, `gmb-audit`, `search-gaps` | A plain-English report card on your homepage, a real accessibility scan, a scored Google Business Profile audit, and the searches Google already ranks you for but you have no page to answer. |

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

**3. Hire your Brand Manager.** Open Claude Code in a folder you'll keep (for example `~/my-business`) and say:
```
hire my brand manager
```
It runs a 15-minute interview and writes a `BRAND.md` file: your voice, your customers, your rules. Every other desk reads that file before it writes anything. That one file is the difference between content that sounds like you and content that sounds like every other AI account on the internet. When your brand changes, say "update my brand".

## Then: hire your bottleneck

Do not put the whole team to work on day one. Ask yourself what you are most behind on right now, and start there:

* Behind on posting? Say `run my marketing desk`
* Unanswered Google reviews piling up? Say `run my reviews desk`
* Customers going quiet after the first visit? Say `run my front desk`
* Not sure why the website isn't bringing in calls? Say `run my website desk`

Run one real task today. Add the next desk when you feel the next bottleneck.

## What is a "skill"?

A skill is a folder with a `SKILL.md` file that teaches Claude Code a repeatable job: when to use it, what to run, and how to present the result. You do not call it directly. You ask in plain English and Claude picks the right one. Open any `SKILL.md` in `skills/` to see exactly how it works (and to learn to write your own).

Some skills have a one-time setup. For example, `a11y-check` installs a headless browser on first run. Each skill's `SKILL.md` spells out its own requirements.

## Finance and Legal: use the official plugins

This kit deliberately does not include bookkeeping or contract skills. Money and law deserve verified tooling and licensed professionals. Anthropic publishes verified plugins for both:

* Finance: https://claude.com/plugins/finance
* Legal: https://claude.com/plugins/legal
* Small Business (payroll planning, cash forecasts, workflows): https://claude.com/plugins/small-business

Every output from those plugins should still be reviewed by a qualified accountant or attorney. That is not fine print. That is the point.

## Hire the team, keep the judgment

Five desks do not make you five times smarter. They make you faster at work you already know how to judge. Read what your team produces before it goes out the door, exactly like you would with a new hire. You are still the owner. The desks work for you.

## Want the work done for you?

These skills find the problems. [Egmer Marketing](https://egmermarketing.com) fixes them: websites, local SEO, accessibility, and AI systems for small businesses. And the [Goggles On AI](https://www.skool.com/goggles-on-ai-5370) community is where small business owners learn to put AI to work without losing their voice or their judgment.

**Goggles On, Let's Ride!**

## License

MIT. Use it, fork it, teach with it. See [LICENSE](LICENSE).
