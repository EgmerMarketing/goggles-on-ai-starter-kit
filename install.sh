#!/usr/bin/env bash
# Installs every skill in this kit into your Claude Code skills folder.
set -euo pipefail

SKILLS_SRC="$(cd "$(dirname "$0")" && pwd)/skills"
SKILLS_DEST="${HOME}/.claude/skills"

mkdir -p "$SKILLS_DEST"

echo "Installing Goggles On AI skills into ${SKILLS_DEST}"
for dir in "$SKILLS_SRC"/*/; do
  name="$(basename "$dir")"
  cp -R "$dir" "$SKILLS_DEST/$name"
  echo "  installed: $name"
done

echo
echo "Done. First hire: open Claude Code in a folder you'll keep and say:  hire my brand manager"
echo "Then put a desk to work:  run my marketing desk"
echo "Some skills have a one-time setup. Check each skill's SKILL.md."
echo "Goggles On, Let's Ride!"
