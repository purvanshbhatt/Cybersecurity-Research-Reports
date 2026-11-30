---
name: bug-bounty-hunting
description: Works bug bounty and vulnerability disclosure programs strictly within their published policy, from scope review and recon through validation, duplicate checks and high-quality submissions. Use when hunting on a public or private program, triaging a candidate bug, or writing or improving a bug bounty report.
---

# Bug Bounty Hunting

The program policy is your authorization. Anything it does not allow, you are not allowed to do. Researchers who win consistently are disciplined about scope and write reports that triagers can verify in five minutes.

## 1. Read the policy before touching anything

Record these items:
- In-scope assets (exact domains, wildcards, apps, API hosts) and out-of-scope assets.
- Excluded vulnerability types. Common exclusions are self-XSS, missing headers without impact, rate limiting on non-sensitive forms, and clickjacking on static pages.
- Testing rules: automated scanning allowed or not, request-rate limits, a required header or user agent, account creation rules, whether you may test payment flows.
- Safe harbor terms and the disclosure policy.

Confirm each discovered asset belongs to the program owner before testing it. Subsidiaries, acquisitions and third-party-hosted services are often out of scope.

## 2. Recon inside scope

- Enumerate subdomains for wildcard scopes. Fingerprint the technology and look for recently deployed features, which carry the freshest bugs.
- Read the JavaScript bundles for API routes, feature flags and hidden parameters, and read the mobile app's API traffic if the mobile app is in scope.
- Map authentication flows, roles and multi-tenant boundaries.

## 3. Hunt where impact lives

Prioritize these classes: broken access control (IDOR/BOLA), account takeover chains, authentication and SSO flaws, SSRF, business logic, injection, and sensitive data exposure.

- Use only your own accounts. Prove cross-account access between two accounts you control, never on real users.
- Stop at the minimum proof. Do not pivot, persist, or access more data than needed.
- If you hit real personal data or credentials, stop, keep only what proves the issue, report quickly, and delete your copies after resolution.

## 4. Validate before submitting

- Reproduce from a clean session following your own written steps.
- State the real impact: who the attacker is, what they need, and what they gain. Drop purely theoretical issues or chain them into something real.
- Check for duplicates: read the program's disclosed reports and any changelog, and search for public write-ups.

## 5. Write the report

- **Title.** Use the pattern "<Vulnerability class> in <feature> allows <attacker> to <impact>".
- **Summary.** Two or three sentences.
- **Steps to reproduce.** Numbered and copy-pasteable, including the exact requests.
- **Proof of concept.** Screenshots or video, plus minimal request and response pairs with secrets redacted.
- **Impact.** Stated in the program's business terms.
- **Severity.** A CVSS vector or the program's own taxonomy, with your reasoning.
- **Suggested fix.**

## Conduct

- Never demand payment or threaten disclosure. Never disclose publicly before resolution and the program's permission.
- Respond to triage questions quickly and with evidence. Dispute severity politely and with facts.
- Keep notes for each program: what you tested, when, and the results. They prevent re-testing and support any dispute.

## References

The program's policy, the disclose.io terms, Bugcrowd VRT, HackerOne platform standards, OWASP WSTG.
