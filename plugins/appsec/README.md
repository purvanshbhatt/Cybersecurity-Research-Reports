# AppSec skills

Secure code review, vulnerability remediation, threat modeling and supply chain security.

Part of the [Cybersecurity Skills Hub](https://github.com/purvanshbhatt/Cybersecurity-Research-Reports): practitioner-grade Agent Skills that make an AI agent work the way an experienced security professional does, with authorization and scope first, a proven methodology, evidence for every claim, and a deliverable someone can act on.

## Skills

| Skill | What it does |
|---|---|
| `secure-code-review` | Reviews source code and pull requests for security vulnerabilities by tracing untrusted input to dangerous sinks and checking authentication, authorization, cryptography and secrets handling, then reports exploitable findings with fixes. |
| `supply-chain-security` | Secures the software supply chain with dependency and SCA scanning, SBOMs, build provenance and signing (SLSA, Sigstore), secrets scanning, CI/CD hardening and safe dependency upgrade practice. |
| `threat-modeling` | Threat models systems, features and architectures using data flow diagrams, trust boundaries, STRIDE, attack trees and LINDDUN for privacy, producing prioritized threats with concrete mitigations and owners. |
| `vulnerability-remediation` | Fixes security vulnerabilities and security-relevant bugs at the root cause with minimal, safe changes, regression tests, variant analysis and verification, then documents the fix. |

## Install

In Claude Code:

```
/plugin marketplace add purvanshbhatt/Cybersecurity-Research-Reports
/plugin install appsec@cybersec-skills
```

For Codex, ChatGPT, Gemini CLI, OpenCode, Antigravity and MCP clients, see the [main README](https://github.com/purvanshbhatt/Cybersecurity-Research-Reports#install).

## License

MIT
