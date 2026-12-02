---
name: compliance-mapping
description: Maps security controls across NIST CSF 2.0, NIST SP 800-53, ISO/IEC 27001:2022, SOC 2, PCI DSS v4.0.1, HIPAA, CIS Controls v8.1, GDPR, NIS2 and DORA, runs gap assessments and builds one common control set. Use for compliance gap analysis, control crosswalks, readiness for a new framework, or finding which requirements a control satisfies.
---

# Compliance Mapping and Gap Assessment

Build one control set and map it to many frameworks. Never run a separate compliance program for each framework. Compliance is the floor, not the goal; map controls by intent, not by keyword.

> Framework versions and regulations change. Check the current version of each before relying on it. This is not legal advice; confirm with counsel which obligations apply.

## Process

1. **Applicability.** List which frameworks apply and why: regulation, contracts, customer demands or certification goals. Define the scope: entities, systems, data types and locations.
2. **Control inventory.** Record existing controls with their owner, description, how they operate, and where evidence lives.
3. **Crosswalk.** Use authoritative mappings where they exist: the NIST CSF 2.0 informative references, NIST OLIR, the Secure Controls Framework (SCF), the CIS Controls mappings, and the AICPA mapping between the Trust Services Criteria and ISO 27001.
4. **Gap assessment.** For each requirement, record its status (implemented, partial, not implemented, or not applicable with a justification), the evidence, the owner, and the remediation.
5. **Prioritize** by risk, deadline (audit dates, regulatory effective dates) and effort.
6. **Track** remediation to closure and re-assess.

## Framework notes

- **NIST CSF 2.0.** Six functions, with Govern added to Identify, Protect, Detect, Respond and Recover. Use profiles and tiers to describe current and target state.
- **ISO/IEC 27001:2022.** Certification needs the ISMS clauses 4 to 10 (context, risk assessment and treatment, Statement of Applicability, internal audit, management review) plus Annex A, which has 93 controls in four themes.
- **SOC 2.** An attestation against the Trust Services Criteria. Security is required; Availability, Confidentiality, Processing Integrity and Privacy are optional. Type I tests design at a point in time, and Type II tests operating effectiveness over a period, typically 3 to 12 months.
- **PCI DSS v4.0.1.** The future-dated requirements became mandatory on 31 March 2025. Shrink scope first, with segmentation and tokenization.
- **HIPAA Security Rule.** Administrative, physical and technical safeguards, and a required risk analysis. Check the status of proposed rule changes.
- **GDPR.** Article 32 (security of processing), Article 30 (records of processing), Article 35 (DPIA), and Article 33 (72-hour breach notification).
- **EU.** NIS2 for essential and important entities. DORA for financial entities, applying from 17 January 2025. The EU AI Act for AI systems.
- **US defense.** CMMC 2.0 builds on NIST SP 800-171.
- **CIS Controls v8.1.** A prioritized baseline in implementation groups IG1 to IG3. A good starting point for smaller organizations.

## Gap register template

| Req ID | Framework | Requirement (summary) | Mapped control | Status | Evidence | Gap | Remediation | Owner | Due | Risk |
|---|---|---|---|---|---|---|---|---|---|---|

## Pitfalls

- Paper compliance: policies saying things nobody does. Auditors test operation, not intent.
- Mapping by keyword similarity instead of what the requirement actually demands.
- Over-scoping. Every system in scope multiplies the evidence burden.
- Marking a control "implemented" without evidence you could hand an auditor today.

## References

NIST CSF 2.0, NIST SP 800-53r5, ISO/IEC 27001:2022 and 27002:2022, the AICPA Trust Services Criteria, PCI DSS v4.0.1, the HIPAA Security Rule, GDPR, NIS2, DORA, CIS Controls v8.1, the Secure Controls Framework.
