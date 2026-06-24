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
* Add the new skill to the table in `README.md`.

## Brand
* Tagline sign-off: **"Goggles On, Let's Ride!"**
* Funnel honestly: free skills find problems, Egmer Marketing fixes them. Never
  promise legal or regulatory compliance from an automated tool.
