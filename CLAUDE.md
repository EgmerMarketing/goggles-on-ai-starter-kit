# Working in this repo

This is the **Goggles On AI Starter Kit**, a collection of Claude Code skills for
small businesses, published free for the Goggles On AI community by Egmer Marketing.

## House style (this repo publishes publicly under the Egmer brand)
* No emojis anywhere.
* No em dashes, no en dashes, no hyphens used as separators, no dash bullet lists.
  Use asterisk bullets, numbered lists, periods, commas, colons, or parentheses.
* No profanity.

## Repo layout
* `skills/<name>/SKILL.md` is each skill: frontmatter (`name`, `description`) plus
  instructions for when to use it, what to run, and how to present results.
* `skills/<name>/scripts/` holds any helper scripts a skill shells out to.
* `install.sh` copies every skill into `~/.claude/skills/`.

## Conventions when adding a skill
* One folder per skill under `skills/`. Folder name equals skill name equals
  frontmatter `name`.
* The `description` is what makes Claude pick the skill. Write it as trigger
  phrases a real user would type ("check my site for accessibility", and so on).
* Keep skills **self-contained**. Bundle their own scripts and `package.json`, and
  document any one-time setup inside the `SKILL.md`.
* Output for non-technical users: translate raw tool output into plain English,
  lead with the verdict, end with prioritized next steps.
* Add the new skill to the org chart table in `README.md`, under a department.
* **The org chart and BRAND.md.** The kit is framed as departments (desks), not a
  flat list. `brand-manager` is the foundation skill: it writes `BRAND.md` (voice,
  customers, rules, facts). Content-producing desks (`marketing-desk`,
  `front-desk`) require BRAND.md and refuse without it. Utility desks
  (`website-desk`, `reviews-desk`, `a11y-check`, `gmb-audit`, `gmb-posts`) work
  without it but use it when present. A new skill must declare which kind it is
  and follow the same lookup: current folder first, then home folder.
* No finance or legal skills in this kit, ever. The README points to Anthropic's
  verified plugins for those.

## Brand
* Tagline sign-off: **"Goggles On, Let's Ride!"**
* Funnel honestly: free skills find problems, Egmer Marketing fixes them. Never
  promise legal or regulatory compliance from an automated tool.
