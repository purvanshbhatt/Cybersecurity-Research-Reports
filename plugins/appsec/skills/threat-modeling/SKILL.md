---
name: threat-modeling
description: Threat models systems, features and architectures using data flow diagrams, trust boundaries, STRIDE, attack trees and LINDDUN for privacy, producing prioritized threats with concrete mitigations and owners. Use during design reviews, before building a new feature or service, for architecture security reviews, or when assessing AI and LLM application risks.
---

# Threat Modeling

The four questions:
1. What are we working on?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good job?

A small model that changes the design beats a big one that sits in a wiki.

## 1. Model the system

Draw a data flow diagram with external entities, processes, data stores, data flows and trust boundaries. Typical boundaries are internet to edge, service to database, tenant to tenant, user to admin, and CI to production.

```mermaid
flowchart LR
  U[User browser] -->|HTTPS| API[API service]
  subgraph Trust boundary: internal network
    API -->|SQL| DB[(Customer DB)]
    API -->|queue| W[Worker]
  end
  W -->|HTTPS| P[Payment provider]
```

List the assets (data, credentials, money, availability) and the security objective for each.

## 2. Find threats

Apply STRIDE to each element and each flow that crosses a boundary.

| Threat | Property violated | Example question |
|---|---|---|
| Spoofing | Authentication | Can someone pretend to be this user or service? |
| Tampering | Integrity | Can data be modified in transit or at rest? |
| Repudiation | Non-repudiation | Could someone deny an action because we do not log it? |
| Information disclosure | Confidentiality | Can data leak through errors, logs, caches or other tenants? |
| Denial of service | Availability | Can someone exhaust a resource or block a dependency? |
| Elevation of privilege | Authorization | Can a user act as an admin or reach another tenant? |

- Build attack trees for the highest-value goals, such as "steal all customer data".
- Use LINDDUN for privacy threats: linkability, identifiability, non-repudiation, detectability, disclosure, unawareness and non-compliance.

**AI and LLM applications** (OWASP Top 10 for LLM Applications, 2025):
- Prompt injection, both direct and indirect through retrieved content.
- Sensitive information disclosure and system prompt leakage.
- Improper output handling: model output reaching a shell, SQL or HTML sink.
- Excessive agency: tools with more permission than the task needs.
- Data and model poisoning, and supply chain risk.
- Vector and embedding weaknesses, misinformation, and unbounded consumption.

Map adversary techniques with MITRE ATLAS.

## 3. Prioritize

Rate likelihood and impact simply (high, medium, low). Focus on flows that cross trust boundaries and on assets with high value.

## 4. Mitigate

Give each threat a decision (mitigate, accept or transfer), a specific control, an owner and a ticket. Turn mitigations into security requirements and test cases, for example from OWASP ASVS, so they get verified.

| ID | Element or flow | STRIDE | Threat | Likelihood | Impact | Mitigation | Status | Owner |
|---|---|---|---|---|---|---|---|---|

## 5. Validate and maintain

Review the model in the design review, update it when the architecture changes, and verify the mitigations through tests or a pentest.

## Lightweight version for pull requests

Ask four questions. Does this add a new trust boundary or external input? New sensitive data? A new privilege or role? A new third-party dependency or integration? If any answer is yes, do a short STRIDE pass on just that change.

## References

Adam Shostack's *Threat Modeling*, the Threat Modeling Manifesto, the OWASP Threat Modeling Cheat Sheet, Microsoft STRIDE, LINDDUN, the OWASP Top 10 for LLM Applications 2025, MITRE ATLAS, the NIST AI RMF.
