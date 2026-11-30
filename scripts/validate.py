#!/usr/bin/env python3
"""Lint the marketplace, plugin manifests and every SKILL.md. Exits 1 on any problem."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL_ID = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")


def frontmatter(path):
    match = re.match(r"^---\n(.*?)\n---\n", path.read_text(encoding="utf-8"), re.S)
    if not match:
        return None
    fields = {}
    for line in match.group(1).splitlines():
        key, sep, value = line.partition(":")
        if sep and not line.startswith(" "):
            fields[key.strip()] = value.strip()
    return fields


errors = []
seen = {}
market = json.loads((ROOT / ".claude-plugin/marketplace.json").read_text(encoding="utf-8"))

for entry in market["plugins"]:
    plugin_dir = ROOT / entry["source"]
    manifest = json.loads((plugin_dir / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
    if manifest["name"] != entry["name"]:
        errors.append(f"{entry['name']}: plugin.json name is {manifest['name']!r}")
    # Portable manifest read by Codex and ChatGPT must agree with the Claude one.
    portable = json.loads((plugin_dir / "plugin.json").read_text(encoding="utf-8"))
    if (portable["name"], portable["version"]) != (manifest["name"], manifest["version"]):
        errors.append(f"{entry['name']}: plugin.json and .claude-plugin/plugin.json disagree on name or version")
    skills = sorted((plugin_dir / "skills").glob("*/SKILL.md"))
    if not skills:
        errors.append(f"{entry['name']}: no skills")
    for skill in skills:
        skill_id = skill.parent.name
        fields = frontmatter(skill)
        if fields is None:
            errors.append(f"{skill_id}: missing YAML frontmatter")
            continue
        if fields.get("name") != skill_id:
            errors.append(f"{skill_id}: frontmatter name {fields.get('name')!r} does not match folder")
        if not SKILL_ID.match(skill_id) or len(skill_id) > 64:
            errors.append(f"{skill_id}: id must be lowercase kebab-case, max 64 chars")
        description = fields.get("description", "")
        if not description or len(description) > 1024:
            errors.append(f"{skill_id}: description must be 1-1024 chars")
        # ": " inside an unquoted YAML value breaks strict YAML parsers in some agents.
        if ": " in description:
            errors.append(f"{skill_id}: description contains ': ' (invalid unquoted YAML)")
        if skill_id in seen:
            errors.append(f"{skill_id}: duplicate id (also in {seen[skill_id]})")
        seen[skill_id] = entry["name"]

for skill in ROOT.glob("plugins/*/skills/*/SKILL.md"):
    if skill.parent.name not in seen:
        errors.append(f"{skill.parent.name}: its plugin is not listed in marketplace.json")

codex_market = json.loads((ROOT / ".agents/plugins/marketplace.json").read_text(encoding="utf-8"))
if [p["name"] for p in codex_market["plugins"]] != [p["name"] for p in market["plugins"]]:
    errors.append(".agents/plugins/marketplace.json lists different plugins than .claude-plugin/marketplace.json")

# The MCP Registry rejects a server.json whose name or version does not match the npm package.
package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
server = json.loads((ROOT / "server.json").read_text(encoding="utf-8"))
if server["name"] != package["mcpName"]:
    errors.append("server.json name must equal package.json mcpName")
if {server["version"], server["packages"][0]["version"], package["version"]} != {package["version"]}:
    errors.append("package.json and server.json versions must match")
if len(server["description"]) > 100:
    errors.append("server.json description must be 100 characters or fewer")

print("\n".join(errors) or f"OK: {len(seen)} skills in {len(market['plugins'])} plugins")
sys.exit(1 if errors else 0)
