---
name: risk-assessment
description: Performs information security risk assessments using NIST SP 800-30, ISO/IEC 27005 and FAIR, producing a risk register with likelihood, impact, owners and treatment decisions. Use for enterprise or system risk assessments, risk register upkeep, risk acceptance, prioritizing security investment, or quantifying cyber risk for executives.
---

# Information Security Risk Assessment

Risk management exists to support decisions. Every risk needs an owner who can act, a clear statement of what could happen, and a decision: treat it, transfer it, avoid it or accept it.

## 1. Set the context

- Scope: the business processes, systems and data in play.
- Risk appetite and tolerance, approved by leadership. For example: "We accept no more than a moderate risk of a regulated-data breach."
- Scoring scales, with concrete anchors so two assessors would give the same score.

## 2. Identify

- **Assets and their value.** Start from business processes and the data and systems they depend on.
- **Threats.** Use CTI and ATT&CK for realistic threat events, and include accidents, insiders and supplier failure.
- **Vulnerabilities and conditions.** Draw on vulnerability scans, control gaps, audit findings and architecture weaknesses.
- **Existing controls.**

Write each risk as a scenario: "<Threat> exploits <vulnerability> in <asset>, causing <impact>." For example: "A ransomware operator uses phished VPN credentials, because VPN has no MFA, to encrypt the file servers, halting order processing for days." "No MFA" alone is a finding, not a risk.

## 3. Analyze

**Qualitative (5x5).** Anchor the scales.

| Likelihood | Anchor | Impact | Anchor (adapt) |
|---|---|---|---|
| 1 Rare | less than once in 10 years | 1 Minimal | under $10k, no customer effect |
| 2 Unlikely | once in 5 to 10 years | 2 Minor | $10k to $100k, brief disruption |
| 3 Possible | once in 1 to 5 years | 3 Moderate | $100k to $1M, regulatory inquiry |
| 4 Likely | about yearly | 4 Major | $1M to $10M, notifiable breach |
| 5 Almost certain | several times a year | 5 Severe | over $10M, existential or safety |

**Quantitative (FAIR).** Annualized risk is loss event frequency times loss magnitude. Estimate each as a calibrated range (minimum, most likely, maximum), run a Monte Carlo simulation, and report the annualized loss exposure as a distribution, for example "a 10% chance of losses above $4M a year". Use it for big decisions and executive conversations.

Record the inherent risk (before controls) and the residual risk (with current controls).

## 4. Evaluate and treat

- Compare residual risk with the appetite.
- Choose a treatment:
  - **Mitigate** with specific controls, owners and dates.
  - **Transfer** through insurance or contract.
  - **Avoid** by stopping the activity.
  - **Accept.** This needs formal sign-off by someone with authority, a rationale, and an expiry or review date.

## Risk register columns

ID, scenario, asset or process, threat, vulnerability, existing controls, inherent likelihood, inherent impact, inherent score, residual score, owner, treatment, actions and due dates, target residual score, status, review date.

## 5. Monitor and communicate

- Review top risks quarterly and the full register yearly, plus after major changes or incidents.
- Track key risk indicators, such as the share of critical vulnerabilities past SLA or MFA coverage.
- For the board, show the top 5 to 10 risks in business language, the trend, and the decisions needed. Not a wall of red.

## Pitfalls

- Uncalibrated scoring, where everything is "high".
- False precision. Quantitative work is only as good as its ranges, so state your assumptions.
- Risks with no owner, or with an owner who cannot act on them.
- Accepted risks that never get reviewed again.

## References

NIST SP 800-30r1, NIST SP 800-37r2, ISO/IEC 27005:2022, ISO 31000, the Open FAIR standard, NIST IR 8286 (integrating cybersecurity into enterprise risk management).
