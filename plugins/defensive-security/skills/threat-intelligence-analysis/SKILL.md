---
name: threat-intelligence-analysis
description: Produces actionable cyber threat intelligence by collecting, validating and analyzing threat data with structured analytic techniques, the Diamond Model, ATT&CK mapping and calibrated confidence language. Use for threat actor profiles, campaign or vulnerability intelligence, IOC and TTP analysis, intelligence requirements, or infosec analysis reports for executives or the SOC.
---

# Threat Intelligence Analysis

Intelligence is information that has been analyzed to support a decision. If no one can act on it, it is not intelligence yet.

## Start from requirements

Agree priority intelligence requirements (PIRs) with stakeholders. For example: "Which threat actors target our sector and how do they get initial access?" or "Are any vulnerabilities in our external estate being exploited in the wild?". Every product must answer a requirement.

## Levels and audiences

| Level | Audience | Output |
|---|---|---|
| Strategic | Executives, board | Trends, risk to business, investment implications |
| Operational | Security leadership, IR | Campaigns, actor intent and capability, likely targets |
| Tactical | SOC, detection, hunt | TTPs mapped to ATT&CK, detection opportunities |
| Technical | Tooling | IOCs with context and expiry |

## Process

1. **Collect** from open sources, ISAC feeds, vendor reporting, internal incidents and telemetry.
2. **Evaluate sources** with the Admiralty code: reliability from A to F, and information credibility from 1 to 6.
3. **Analyze.**
   - Use the Diamond Model (adversary, capability, infrastructure, victim) to link events.
   - Map behavior to ATT&CK techniques. TTPs outlast IOCs.
   - Use Analysis of Competing Hypotheses when the evidence is ambiguous. Write down what would disprove your main hypothesis.
   - Attribute only when it changes a decision, and only with strong, layered evidence.
4. **Produce** using the template below.
5. **Disseminate** with TLP 2.0 markings. Share machine-readable data as STIX 2.1 over TAXII, or through MISP.
6. **Collect feedback.** Ask whether it was used and what was missing.

## Confidence and estimative language

Separate likelihood from confidence. Use consistent terms from ICD 203, such as "almost no chance", "unlikely", "roughly even chance", "likely" and "almost certainly". Pair each judgment with a confidence level (low, moderate or high) and the reason for it.

## Product template

```
Title / TLP / Date / PIR answered
BLUF:            <the answer and what to do, in 2-3 sentences>
Key judgments:   <judgment, likelihood, confidence, why>
Details:         <narrative, Diamond Model summary, timeline>
ATT&CK:          <techniques observed, with procedure detail>
Recommendations: <detections, hunts, mitigations, owners>
IOCs (appendix): <type, value, context, first/last seen, expiry>
Sources:         <with Admiralty ratings>
```

## Vulnerability intelligence

For each vulnerability, state the exploitation status (proof of concept, exploited in the wild, KEV-listed), the affected products and versions, whether you are exposed (asset inventory match), the recommended action, and how urgent it is.

## Pitfalls

- IOC dumps without context or expiry dates.
- Confirmation bias and mirror imaging (assuming the adversary thinks like you).
- Recycling vendor reporting without checking it.
- Stale intelligence. IOCs decay within weeks; TTPs last much longer.

## References

ICD 203, the Diamond Model of Intrusion Analysis, MITRE ATT&CK, FIRST TLP 2.0, STIX 2.1 and TAXII, MISP, the CTI-CMM, Heuer's *Psychology of Intelligence Analysis*.
