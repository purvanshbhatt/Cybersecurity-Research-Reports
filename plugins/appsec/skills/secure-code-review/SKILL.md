---
name: secure-code-review
description: Reviews source code and pull requests for security vulnerabilities by tracing untrusted input to dangerous sinks and checking authentication, authorization, cryptography and secrets handling, then reports exploitable findings with fixes. Use when reviewing a PR or codebase for security, auditing a feature before release, or validating SAST results.
---

# Secure Code Review

Find the bugs an attacker would actually use, rank them honestly, and give fixes a developer can apply today. Low noise beats long lists.

## 1. Understand before you judge

- Identify the languages, frameworks and the protections they already provide (ORM parameterization, template auto-escaping, CSRF middleware).
- List the entry points: routes and handlers, GraphQL resolvers, message consumers, CLI arguments, file parsers, webhooks and scheduled jobs.
- Map the trust boundaries: where untrusted data enters, where privilege changes, and where data crosses tenants.
- Find the authentication and authorization middleware and learn how routes opt in or out.

## 2. Trace sources to sinks

Sources are request parameters, headers, cookies, bodies, uploaded files, environment and config that users can influence, queue messages, and database fields written by users.

| Class (CWE) | Dangerous sinks | Safe pattern |
|---|---|---|
| SQL injection (89) | String-built queries, raw ORM calls | Parameterized queries or bound ORM parameters |
| Command injection (78) | `system`, `exec`, `subprocess(..., shell=True)` | Argument arrays, no shell, allowlisted values |
| XSS (79) | `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, a `\|safe` filter | Auto-escaping templates, contextual encoding, CSP |
| SSRF (918) | HTTP clients given user-supplied URLs | Allowlist hosts, block private and metadata ranges after DNS resolution, disable redirects |
| Path traversal (22) | File open or send with a user path | Canonicalize and check the base prefix, or look files up by ID |
| Deserialization (502) | `pickle`, `yaml.load`, Java `ObjectInputStream`, .NET `BinaryFormatter` | JSON or other data-only formats, `yaml.safe_load` |
| XXE (611) | XML parsers with default settings | Disable DTDs and external entities |
| Template injection (1336) | Rendering user input as a template | Never use user input as a template |
| Open redirect (601) | `redirect(user_url)` | Allowlist relative paths |
| Weak crypto (327, 330) | MD5 or SHA-1 for passwords, ECB mode, static IVs, non-cryptographic RNG for tokens | Argon2id or bcrypt, AEAD such as AES-GCM, a CSPRNG |

## 3. Authentication and authorization (the most-missed bugs)

- Every non-public route requires authentication, including new routes and internal APIs.
- Object-level checks: every read or write of a record verifies the caller owns it or shares its tenant. Missing checks here are IDOR/BOLA.
- Function-level checks: admin and privileged actions verify the role on the server, never in the client.
- JWT handling verifies the signature, a fixed algorithm, expiry, issuer and audience.
- Sessions are rotated on login, invalidated on logout, and use secure cookie flags.

## 4. Other checks

- **Secrets.** Look for hard-coded keys and tokens, secrets in logs or error messages, and committed `.env` files. Run gitleaks or trufflehog.
- **Errors and logging.** No stack traces shown to users, no sensitive data in logs, and security events logged.
- **Concurrency.** Check-then-act races (TOCTOU), double-spend and missing locks or transactions.
- **Input limits.** Size, count and recursion limits, and regular expressions vulnerable to ReDoS.
- **Dependencies and IaC.** Hand off to `supply-chain-security` and `cloud-security-assessment`.

## 5. Triage SAST output

Run Semgrep or CodeQL, then confirm each hit is reachable from a real source and exploitable. Record why each false positive is false, so the suppression is auditable.

## Finding format

```
[Severity] <Title> (CWE-###)
Location:  path/to/file.ext:LINE
Path:      <source> -> <transformations> -> <sink>
Scenario:  <who can exploit it, how, and what they gain>
Fix:       <minimal code change, ideally as a diff>
Test:      <regression test that fails before the fix and passes after>
```

## Pitfalls

- Reporting style nits as security findings.
- Reporting theoretical issues that have no reachable path.
- Hunting injection and missing the authorization bugs.
- Trusting client-side validation.

## References

The OWASP Code Review Guide, OWASP ASVS 5.0, the OWASP Cheat Sheet Series, the CWE Top 25, Semgrep, CodeQL.
