---
name: security-policy-writing
description: Writes and reviews information security policies, standards, procedures and guidelines that are enforceable, auditable and mapped to frameworks, with clear ownership, exceptions and review cycles. Use when drafting or updating a security policy, acceptable use policy, standard or procedure, or reviewing policy documents for gaps.
---

# Security Policy Writing

A good policy is short, enforceable and true. Auditors test every "must". Never write a requirement the organization does not, or cannot, meet.

## Document hierarchy

| Type | Answers | Example | Changes |
|---|---|---|---|
| Policy | What and why (management intent) | "All access to company systems must be authenticated and authorized." | Rarely; executive approval |
| Standard | Specific mandatory requirements | "Passwords must be at least 14 characters; MFA is required for all remote access." | When technology changes |
| Procedure | How, step by step | "How to provision a new employee account" | Often; team-owned |
| Guideline | Recommended practice | "Use a password manager." | Freely |

Keep technology-specific detail in standards and procedures so the policy stays stable.

## Writing rules

- Use RFC 2119 terms consistently: "must" and "must not" are mandatory, "should" is recommended, and "may" is optional.
- Make each requirement testable: who must do what, to what, and by when.
- Put one requirement in each numbered statement (for example 5.3) so it can be traced in audits and mappings.
- Write in plain language with active voice, and define the terms you use.
- Name roles, not people.

**Weak:** "Systems should be kept secure and patched regularly."
**Strong:** "5.2 System owners must apply critical security patches to internet-facing systems within 7 days of release, per the Vulnerability Management Standard."

## Section template

1. Purpose
2. Scope (who and what it applies to)
3. Roles and responsibilities
4. Policy statements (numbered)
5. Compliance and enforcement
6. Exceptions (how to request one, who approves, maximum duration, compensating controls)
7. Related documents and framework mapping
8. Definitions
9. Document control (owner, approver, version, effective date, next review date, change history)

## Core document set

Information security policy (the top-level policy), acceptable use, access control and identity, authentication and passwords, data classification and handling, encryption and key management, vulnerability and patch management, logging and monitoring, incident response, business continuity and disaster recovery, backup, change management, secure development, third-party risk, asset management, remote work and BYOD, physical security, data retention and privacy, and acceptable use of AI tools.

## Lifecycle

- Map each statement to framework controls (see `compliance-mapping`).
- Get approval at the right level, publish centrally, have staff acknowledge it, and train them on it.
- Review at least yearly, and after a major incident, a regulatory change or a reorganization.
- Track exceptions in a register with expiry dates.

## Reviewing an existing policy

Check for untestable or aspirational statements, requirements nobody follows (the gap between paper and practice), stale technology references, missing owners or review dates, conflicts with other documents, and missing exception paths.

## References

ISO/IEC 27001:2022 clause 5.2 and Annex A 5.1, NIST SP 800-53r5 (the -1 "Policy and Procedures" controls), NIST CSF 2.0 GV.PO, the SANS policy templates (adapt them, never copy blindly), RFC 2119.
