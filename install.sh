#!/usr/bin/env bash
# Copy every skill in this repo into an AI agent's skills folder.
set -euo pipefail

usage() {
  cat <<'EOF'
Usage: ./install.sh <target> [--project]

Targets:
  claude       Claude Code                    ~/.claude/skills         (--project: .claude/skills)
  agents       Codex, Gemini CLI, OpenCode,   ~/.agents/skills         (--project: .agents/skills)
               Antigravity workspace
  antigravity  Antigravity global             ~/.gemini/config/skills  (--project: .agents/skills)

--project installs into the current directory instead of your home folder.
Claude Code users can also install as plugins: see README.md.
EOF
  exit 1
}

case "${1:-}" in
  claude)      user_dir="$HOME/.claude/skills";        project_dir=".claude/skills" ;;
  agents)      user_dir="$HOME/.agents/skills";        project_dir=".agents/skills" ;;
  antigravity) user_dir="$HOME/.gemini/config/skills"; project_dir=".agents/skills" ;;
  *) usage ;;
esac

case "${2:-}" in
  "")        dest="$user_dir" ;;
  --project) dest="$project_dir" ;;
  *) usage ;;
esac

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Marks folders this script owns, so a re-run updates them but never overwrites your own skills.
marker=".cybersec-skills"
mkdir -p "$dest"
installed=0
skipped=0
for src in "$repo"/plugins/*/skills/*/; do
  name="$(basename "$src")"
  target="$dest/$name"
  if [ -e "$target" ] && [ ! -e "$target/$marker" ]; then
    echo "skip  $name (a skill with this name exists and was not installed by this script)"
    skipped=$((skipped + 1))
    continue
  fi
  rm -rf "$target"
  cp -R "$src" "$target"
  touch "$target/$marker"
  installed=$((installed + 1))
done
echo "Installed $installed skills into $dest ($skipped skipped)."
