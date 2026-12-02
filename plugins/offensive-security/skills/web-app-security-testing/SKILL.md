---
name: web-app-security-testing
description: Tests web applications and APIs for security flaws using the OWASP WSTG, ASVS and API Security Top 10, with manual verification, safe proofs of impact and clear reproduction steps. Use for authorized web or API pentests, pre-release security testing, or verifying a reported web vulnerability.
---

# Web Application and API Security Testing

Automated scanners find perhaps a third of what matters. The high-value bugs (broken access control, business logic, authentication flaws) need a human who understands what the application is supposed to do.

## Before testing

- Confirm written authorization and the exact scope: hostnames, API base paths, environments. Prefer staging. Production testing needs explicit sign-off.
- Get test accounts: at least two per role, and two tenants if the app is multi-tenant. Never test with, or against, real customer data.
- Collect the API specification (OpenAPI or Postman collection), GraphQL schema, role matrix and architecture notes. White-box context finds more, faster.

## Map the application

1. Crawl authenticated and unauthenticated. List every function, parameter, role and state change.
2. Build the access-control matrix: which role can call which endpoint on which object.
3. Note the technology stack, the third-party integrations (payments, SSO, webhooks) and every place the server fetches a URL or parses a file.

## Test areas (highest yield first)

- **Access control.** Test IDOR/BOLA by swapping object IDs between your two accounts. Also test function-level authorization (BFLA), mass assignment of privileged fields, tenant isolation, forced browsing to admin routes, and direct calls to endpoints the UI hides.
- **Authentication.** Cover password and reset flows (token entropy, expiry, reuse, host-header poisoning), MFA enrollment and bypass paths, and account enumeration. For JWTs, check algorithm handling, key confusion, expiry and audience. For OAuth/OIDC, check `redirect_uri` validation, `state`, PKCE and token leakage.
- **Session management.** Check cookie flags (`Secure`, `HttpOnly`, `SameSite`), rotation on login and privilege change, invalidation on logout, and idle and absolute timeouts.
- **Injection.** Cover SQL, NoSQL, OS command, LDAP, server-side template injection and XXE. Treat XSS by context: reflected, stored and DOM, and HTML versus attribute versus JavaScript versus URL. Also test insecure deserialization.
- **SSRF.** Look at URL fetchers, webhooks, import-from-URL, PDF and image renderers. Check whether internal or cloud-metadata endpoints are reachable.
- **Files.** Test upload type and content validation, path traversal, archive extraction, and whether stored files are served from the app origin.
- **Business logic.** Try race conditions on balance or coupon actions, skipped workflow steps, negative or huge quantities, replayed one-time actions, and price manipulation.
- **APIs.** Test rate limiting, excessive data exposure in responses, old API versions that are still live, pagination and filter abuse, and GraphQL introspection, depth, batching and aliasing limits.
- **Configuration.** Check CSP, HSTS and the other security headers, the CORS policy, verbose errors and stack traces, exposed debug, admin or actuator endpoints, directory listing, and TLS configuration.

## Safe proof of impact

- Prove a bug with the minimum demonstration. For example: one record you own read across accounts, a boolean or time-based confirmation instead of a data dump, or an out-of-band callback to a server you control instead of probing internal hosts.
- Get approval before any automated exploitation tool, and keep its intensity low. Never run destructive payloads, mass data extraction or stress tests.
- If you reach real customer data, stop, capture the minimum evidence, and notify the client contact.

## Reporting each finding

Title, severity (CVSS v4.0 plus business context), CWE, affected endpoint and parameter, the exact request and response (with secrets redacted), numbered reproduction steps, impact in business terms, a code-level fix, and retest criteria. Group findings with the same root cause; one missing authorization middleware is one finding with many instances.

## Tools

Burp Suite or OWASP ZAP as the core proxy, plus ffuf for content discovery and nuclei for known-issue checks (verify every hit). Add Postman or Bruno for API flows, and browser devtools for DOM issues.

## References

OWASP WSTG, OWASP ASVS 5.0, OWASP API Security Top 10 (2023), OWASP Top 10, CWE Top 25, PortSwigger Web Security Academy.
