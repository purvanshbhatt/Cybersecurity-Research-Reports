---
name: third-party-risk
description: Assesses and manages vendor and third-party security risk through tiering, proportional due diligence, security questionnaires such as SIG and CAIQ, SOC 2 report review, contract clauses and ongoing monitoring. Use when onboarding a vendor, reviewing a SOC 2 report or questionnaire, building a TPRM program, or assessing supply chain and SaaS risk.
---

# Third-Party Risk Management

Outsourcing a service does not outsource the risk. Match the depth of review to what the vendor can damage, and put your requirements in the contract, where they can be enforced.

## 1. Tier the vendor

| Tier | Typical criteria | Due diligence |
|---|---|---|
| 1 Critical | Handles sensitive or regulated data, or is critical to operations, or has privileged network or identity integration | SOC 2 Type II or ISO 27001 review, full questionnaire (SIG Core or CAIQ), pentest summary, architecture call, annual reassessment |
| 2 High | Limited sensitive data, or important but replaceable | SOC 2 or ISO review, or a SIG Lite questionnaire, every 1 to 2 years |
| 3 Low | No sensitive data, no integration | Self-attestation and basic checks |

## 2. Review a SOC 2 report properly

- **Type and period.** A Type II report covering a recent period. Ask for a bridge letter to cover any gap up to today.
- **Opinion.** Is it unqualified? A qualified opinion means controls failed.
- **Scope.** Does the system description cover the service you actually use?
- **Exceptions.** Read the testing results. Exceptions in access control or change management matter.
- **Complementary user entity controls (CUECs).** These are your responsibilities, such as managing your own users. Make sure you do them.
- **Subservice organizations.** Under the carve-out method, their controls are not tested here, so you need their reports too.

For an ISO 27001 certificate, check the scope statement, the validity dates, whether the certification body is accredited, and ask for the Statement of Applicability.

## 3. Red flags

No independent assurance for a critical vendor. Vague answers on encryption, access control or incident response. No MFA for admin access. No breach notification commitment. Reluctance to share a pentest summary. Recent breaches with poor transparency.

## 4. Contract clauses

- Security requirements, or a security addendum.
- Breach notification within a fixed time (for example 24 to 72 hours) with defined content.
- Right to audit, or to receive independent reports every year.
- Data location, plus notice of and the right to object to new subprocessors.
- A data processing agreement where personal data is involved (GDPR Article 28).
- Data return and deletion at termination, with certification.
- Insurance requirements, SLAs and liability caps proportionate to the risk.

## 5. Ongoing monitoring

- Reassess on schedule by tier, and whenever the scope of the service changes.
- Watch for breaches and news. Treat security ratings services as one signal, not the truth.
- Track remediation commitments to closure.
- **Offboarding.** Revoke access and integrations, retrieve or delete data, and get written confirmation.

## Fourth parties and concentration

Know your critical vendors' own critical vendors, such as cloud providers. Watch for concentration risk, where many critical services fail together.

## Vendor risk summary template

```
Vendor / service / tier / business owner
Data and access:      <types, volume, integration>
Assurance reviewed:   <SOC 2 Type II period, ISO cert, questionnaire>
Key findings:         <gaps, exceptions, red flags>
Residual risk:        <low | medium | high>, rationale
Decision:             <approve | approve with conditions | reject>
Conditions / actions: <owner, due date>
Next review:          <date>
```

## References

The Shared Assessments SIG, CSA CAIQ and CCM, NIST SP 800-161r1, ISO/IEC 27036, the AICPA SOC 2 guide, the EBA outsourcing guidelines, the DORA ICT third-party risk requirements.
