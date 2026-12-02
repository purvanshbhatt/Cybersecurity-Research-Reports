# Cybersecurity Skills Hub & Research Reports 🛡️
**Author: Purvansh Bhatt**

Practitioner-grade cybersecurity skills for AI agents: Claude Code, OpenAI Codex, Google Antigravity, Gemini CLI, OpenCode, and any agent that supports the [Agent Skills](https://agentskills.io) `SKILL.md` standard. Each skill encodes how an experienced security professional runs that kind of work: authorization and scope first, a proven methodology, evidence for every claim, and a deliverable someone can act on.

The repository also holds my forensic research and incident reports ([below](#research-reports)).

## Skills catalog

| Plugin | Skill | Use it for |
|---|---|---|
| `offensive-security` | `pentest-engagement` | Authorized network, AD and infrastructure pentests, end to end |
| | `web-app-security-testing` | Web and API testing with OWASP WSTG, ASVS and the API Top 10 |
| | `red-team-operations` | Objective-based adversary emulation with white-cell control |
| | `bug-bounty-hunting` | Policy-compliant hunting, validation and report writing |
| | `vulnerability-assessment` | VAPT scanning, triage, and KEV/EPSS-based prioritization |
| | `cloud-security-assessment` | AWS, Azure and GCP posture and IAM attack-path review |
| `defensive-security` | `soc-alert-triage` | Evidence-based alert triage and escalation |
| | `detection-engineering` | Detection-as-code with Sigma, KQL and SPL, tested and tuned |
| | `threat-hunting` | Hypothesis-driven hunts (PEAK) that become detections |
| | `threat-intelligence-analysis` | CTI products, Diamond Model, ATT&CK and confidence language |
| | `purple-team-exercise` | Collaborative control validation and gap closure |
| `dfir` | `incident-response` | NIST SP 800-61r3 incident handling and playbooks |
| | `digital-forensics` | Sound acquisition, artifact analysis and timelines |
| | `malware-triage` | Safe, isolated triage that produces IOCs and YARA |
| `grc` | `compliance-mapping` | Crosswalks and gap assessments across major frameworks |
| | `risk-assessment` | NIST 800-30, ISO 27005 and FAIR risk registers |
| | `security-policy-writing` | Enforceable, auditable policies and standards |
| | `audit-readiness` | SOC 2, ISO 27001 and PCI DSS evidence and audit management |
| | `third-party-risk` | Vendor tiering, SOC 2 report review and contract clauses |
| `appsec` | `secure-code-review` | Source-to-sink security review of code and PRs |
| | `vulnerability-remediation` | Root-cause security fixes with regression tests |
| | `threat-modeling` | STRIDE, LINDDUN and LLM threat models |
| | `supply-chain-security` | SBOM, SCA, SLSA, signing and CI/CD hardening |
| `it-ops` | `system-hardening` | CIS and STIG hardening and patch management |
| | `identity-access-admin` | Joiner-mover-leaver, MFA, PAM and access reviews |
| | `it-ticket-resolution` | Security-aware helpdesk troubleshooting and documentation |

## Install

### Claude Code (as plugins)

Inside Claude Code:

```
/plugin marketplace add purvanshbhatt/Cybersecurity-Research-Reports
/plugin install offensive-security@cybersec-skills
```

Install any of `offensive-security`, `defensive-security`, `dfir`, `grc`, `appsec` or `it-ops` the same way. From a shell, use `claude plugin marketplace add ...` and `claude plugin install ...`.

### Codex, Gemini CLI, OpenCode, Antigravity (and Claude Code without plugins)

```bash
git clone https://github.com/purvanshbhatt/Cybersecurity-Research-Reports.git
cd Cybersecurity-Research-Reports
./install.sh agents        # ~/.agents/skills
```

| Target | Installs to | Read by |
|---|---|---|
| `./install.sh agents` | `~/.agents/skills` | Codex, Gemini CLI, OpenCode |
| `./install.sh antigravity` | `~/.gemini/config/skills` | Antigravity App and CLI (global) |
| `./install.sh claude` | `~/.claude/skills` | Claude Code, OpenCode |

Add `--project` to install into the current project instead (`.agents/skills` or `.claude/skills`), which Antigravity also reads per workspace. Re-run the installer to update. It never overwrites a skill it did not install.

### Codex and the ChatGPT desktop app (as plugins)

```bash
codex plugin marketplace add purvanshbhatt/Cybersecurity-Research-Reports
```

Then install the plugins you want from the Plugins Directory.

### Skills CLI (Cursor, Windsurf, Copilot and 70+ other agents)

```bash
npx skills add purvanshbhatt/Cybersecurity-Research-Reports
```

### Any MCP client (Claude Desktop, Cursor, VS Code, Windsurf, Zed)

The [`cybersec-skills`](https://www.npmjs.com/package/cybersec-skills) npm package is a zero-dependency MCP server. It exposes every skill as a prompt and as two tools: `list_skills` and `get_skill`.

```json
{
  "mcpServers": {
    "cybersec-skills": { "command": "npx", "args": ["-y", "cybersec-skills"] }
  }
}
```

Or from a shell: `claude mcp add cybersec-skills -- npx -y cybersec-skills`, or `codex mcp add cybersec-skills -- npx -y cybersec-skills`.

### ChatGPT

On plans with Skills, open **Skills → Add → Upload from your computer** and upload a skill folder from `plugins/<plugin>/skills/`. On other plans, paste a `SKILL.md` into a Project's instructions.

### Any other agent or LLM app

Each skill is plain Markdown. Load `plugins/<plugin>/skills/<skill>/SKILL.md` into the system prompt, or retrieve it as context when a task matches the skill's `description`.

## Using the skills

Agents choose a skill automatically when a request matches its description. To call one explicitly:

| Agent | Syntax |
|---|---|
| Claude Code (plugin) | `/offensive-security:pentest-engagement` |
| Claude Code (installed skill) | `/pentest-engagement` |
| Codex | `$pentest-engagement` |
| Antigravity | `/pentest-engagement` |
| OpenCode | `@pentest-engagement` |
| Gemini CLI | Name the skill in your prompt |

## Ethics and authorization

The offensive skills are for **authorized** testing only. Each one makes the agent confirm written authorization and scope before any active step, prefer the least invasive proof of impact, and stop on out-of-scope or sensitive data. Nothing here replaces legal advice; confirm regulatory obligations with counsel.

## Contributing

Add `plugins/<plugin>/skills/<skill-id>/SKILL.md` with YAML frontmatter: a `name` matching the folder and a `description` saying what the skill does and when to use it. Then run:

```bash
npm test                 # MCP server tests and scripts/validate.py
claude plugin validate .
```

To release, bump `version` in `package.json` and in both places in `server.json`. `npm test` fails if they differ.

---

## Research Reports

This repository serves as a technical annex to my [Professional Portfolio](http://localhost:5173/). It contains deep-dive forensic analysis, incident response playbooks, and GRC policy frameworks developed through active lab simulations.

### 🚀 Featured Project: Cloud-Native SOC (GCP)
*Architecture, Detection Engineering, and Control Validation.*

- **The Challenge:** Default cloud configurations often lack the telemetry needed to detect "Living off the Land" (LotL) attacks.
- **The Solution:** Built a 3-node SOC in GCP using Wazuh and Sysmon.
- **The Data:** Successfully ingested and analyzed **64,000+ authentication events** to identify distributed brute-force patterns.
- **The GRC Win:** Identified a critical control gap and implemented a NIST-compliant remediation plan.

### 🔍 Research Categories

#### 🛠️ [Incident Reports](./Incident-Reports/)
*Technical post-mortems and forensic findings.*
- **[GCP SOC Lab Report](./Incident-Reports/GCP-SOC-Lab.md):** Detecting T1110 (Brute Force) and T1059 (PowerShell Obfuscation).
- **[LockBit 3.0 Simulation](./Incident-Reports/Ransomware-Analysis.md):** Containment and recovery workflows.

#### ⚡ [Systems & Kernel Engineering: Kali Maintenance & Crash Recovery](./kali-maintenance-scripts/)
*Forensic memory analysis and kernel remediation of hybrid GPU power state desync.*
- **[Technical Forensic Report](./kali-maintenance-scripts/TECHNICAL_REPORT.md):** Diagnosing VRAM desynchronization, kernel traps at `0x39d303c40000`, and dpkg general protection faults across ACPI sleep states.
- **[Automation Toolkit & Recovery Suite](./kali-maintenance-scripts/README.md):** Production-grade bash suite (`fix-all`, `fix-apps`, `update-all`) for automated recovery, kernel hardening, and rolling release sync.

#### ⚖️ [Compliance & GRC](./Compliance-GRC/)
*Policy engineering and risk management.*
- **Vulnerability Management Policy:** Standards for cloud-native asset scanning.
- **Account Lockout Framework:** Mitigating credential access risk via technical controls.

### 🛠️ Tools & Standards
- **Platforms:** Google Cloud Platform (GCP), Ubuntu, Windows Server 2025.
- **Tools:** Wazuh, Sysmon, Nmap, Hydra, Mimikatz.
- **Frameworks:** MITRE ATT&CK, NIST SP 800-53, NIST CSF.

---
**Contact:** [purvansh95b@gmail.com](mailto:purvansh95b@gmail.com) | [LinkedIn](https://www.linkedin.com/in/purvanshbhatt)
