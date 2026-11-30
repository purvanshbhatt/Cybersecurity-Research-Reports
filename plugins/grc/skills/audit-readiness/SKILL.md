---
name: audit-readiness
description: Prepares organizations for security and compliance audits such as SOC 2, ISO/IEC 27001, PCI DSS and internal audit by scoping, collecting sampled evidence, testing controls and managing auditor requests and findings. Use when preparing for an audit, building an evidence library, responding to auditor requests, or remediating audit findings.
---

# Audit Readiness

Auditors test two things. Is the control designed to meet the requirement? Did it actually operate, every time, across the whole period? Prepare for the second one; that is where findings come from.

## Timeline

- **3 to 6 months before.** Run a readiness assessment, fix design gaps, and start collecting evidence.
- **SOC 2 Type II.** The observation period (3 to 12 months) must show the control operating throughout. A control fixed in month 5 of a 6-month window still produces an exception.
- **ISO 27001.** Stage 1 reviews documentation and readiness. Stage 2 tests implementation. Surveillance audits follow every year.

## Evidence principles

- **Population, then sample.** Auditors pick from the complete population, such as all terminations in the period. Be able to produce that population from the system of record.
- **System-generated beats screenshots.** Exports, logs and reports with timestamps and the source system visible.
- **In period.** Evidence must fall inside the audit period.
- **Indexed.** Keep a control-to-evidence map with the control ID, the evidence item, the owner, the location and the collection date.
- **Never fabricate, edit or backdate evidence.** A missed control is a finding. Falsified evidence ends the audit and the trust behind it.

## Common controls and how they are tested

| Control | What auditors sample |
|---|---|
| User access reviews | Each quarterly review, the reviewer sign-off, and proof the removals were actually made |
| Joiner, mover, leaver | Terminated users: HR termination date against account disable date, within the SLA |
| Change management | Changes: ticket, approval, testing, approver different from implementer, deployment record |
| Vulnerability management | Scan reports and on-time remediation against the SLA |
| Backups | Job success records and at least one successful restore test |
| Security awareness | Training completion records for in-scope staff, including new hires |
| Incident response | The plan, a tabletop or real incident record, and post-incident actions |
| Vendor management | Vendor inventory, risk reviews and contract clauses |
| Logging and monitoring | Log sources, retention, alert review evidence |
| Encryption | Configuration showing encryption at rest and in transit for in-scope data |

## Dry run

Before the auditor arrives, pull your own samples for each control and test them as the auditor would. Fix the process gaps and document any known exceptions with root cause and remediation.

## During the audit

- Have one coordinator and a tracker for the PBC ("provided by client") request list, with an owner and due date for each request.
- Answer exactly what is asked, accurately. Do not volunteer speculation, and do not guess. Say "we will confirm".
- Review draft findings carefully, and correct factual errors with evidence.

## Findings

- For each finding, write a management response covering the root cause, the remediation plan, the owner and the date. Fix the process, not just the instance.
- Understand the severity levels: an exception in testing, a control deficiency, a significant deficiency, a qualified opinion, or an ISO major or minor nonconformity.

## Continuous compliance

Automate evidence collection with GRC platforms or scripts against system APIs, and review controls monthly, not once a year.

## References

The AICPA SOC 2 guide and Trust Services Criteria, ISO/IEC 27001:2022 and ISO/IEC 27007, the PCI DSS v4.0.1 testing procedures, the IIA standards.
