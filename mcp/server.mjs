#!/usr/bin/env node
// MCP server (stdio) that serves every skill in ../plugins as tools and prompts.
// No dependencies on purpose: a security tool should not pull a supply chain into every install.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
// Newest first. A client asking for a version not listed here gets the newest.
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

class RpcError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function loadSkills() {
  const skills = new Map();
  const pluginsDir = join(ROOT, "plugins");
  for (const plugin of readdirSync(pluginsDir).sort()) {
    const skillsDir = join(pluginsDir, plugin, "skills");
    if (!existsSync(skillsDir)) continue;
    for (const id of readdirSync(skillsDir).sort()) {
      const file = join(skillsDir, id, "SKILL.md");
      if (!existsSync(file)) continue;
      const text = readFileSync(file, "utf8");
      // Frontmatter comes first, so the first description line is the skill's.
      const description = /^description:\s*(.+)$/m.exec(text)?.[1].trim() ?? "";
      skills.set(id, { id, plugin, description, text });
    }
  }
  return skills;
}

const skills = loadSkills();

const TOOLS = [
  {
    name: "list_skills",
    title: "List cybersecurity skills",
    description:
      "List the available cybersecurity skills (pentesting, SOC, detection, DFIR, GRC, AppSec, IT operations) with when to use each. Optionally filter by keywords.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Keywords that must all appear in the skill name, plugin or description, for example 'phishing' or 'soc 2'.",
        },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_skill",
    title: "Get a cybersecurity skill",
    description:
      "Return the full instructions (SKILL.md) for one skill. Use list_skills to find the name, then follow the returned instructions to do the task.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "Skill name, for example 'incident-response'." } },
      required: ["name"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

function text(value, isError = false) {
  return { content: [{ type: "text", text: value }], ...(isError && { isError }) };
}

function callTool(name, args = {}) {
  if (name === "list_skills") {
    const terms = String(args.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    const hits = [...skills.values()].filter((s) =>
      terms.every((t) => `${s.id} ${s.plugin} ${s.description}`.toLowerCase().includes(t)),
    );
    if (!hits.length) return text(`No skills match "${args.query}". Call list_skills without a query to see all ${skills.size}.`);
    return text(hits.map((s) => `- ${s.id} (${s.plugin}): ${s.description}`).join("\n"));
  }
  if (name === "get_skill") {
    const skill = skills.get(args.name);
    return skill ? text(skill.text) : text(`Unknown skill "${args.name}". Call list_skills to see valid names.`, true);
  }
  throw new RpcError(-32602, `Unknown tool: ${name}`);
}

function getPrompt(name, args = {}) {
  const skill = skills.get(name);
  if (!skill) throw new RpcError(-32602, `Unknown prompt: ${name}`);
  const task = args.task ? `\n\n---\n\nTask: ${args.task}` : "";
  return {
    description: skill.description,
    messages: [{ role: "user", content: { type: "text", text: skill.text + task } }],
  };
}

function handle(method, params) {
  switch (method) {
    case "initialize":
      return {
        protocolVersion: PROTOCOL_VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {}, prompts: {} },
        serverInfo: { name: "cybersec-skills", title: "Cybersecurity Skills", version },
        instructions:
          "Practitioner cybersecurity skills. For a security task, call list_skills to find the matching skill, then get_skill and follow its instructions. Offensive skills require written authorization and a defined scope before any active testing.",
      };
    case "ping":
      return {};
    case "tools/list":
      return { tools: TOOLS };
    case "tools/call":
      return callTool(params.name, params.arguments);
    case "prompts/list":
      return {
        prompts: [...skills.values()].map((s) => ({
          name: s.id,
          description: s.description,
          arguments: [{ name: "task", description: "What you want to do: the alert, system, scope or question.", required: false }],
        })),
      };
    case "prompts/get":
      return getPrompt(params.name, params.arguments);
    default:
      throw new RpcError(-32601, `Method not found: ${method}`);
  }
}

function send(message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
}

process.stdout.on("error", () => process.exit(0)); // client went away
if (process.stdin.isTTY) console.error("cybersec-skills MCP server: waiting for an MCP client on stdin. See the README for setup.");

createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ id: null, error: { code: -32700, message: "Parse error" } });
  }
  // Notifications have no id, and this server sends no requests, so neither needs a reply.
  if (msg.id === undefined || msg.method === undefined) return;
  try {
    send({ id: msg.id, result: handle(msg.method, msg.params ?? {}) });
  } catch (err) {
    const code = err instanceof RpcError ? err.code : -32603;
    send({ id: msg.id, error: { code, message: err.message } });
  }
});
