---
name: purple-team-exercise
description: Runs collaborative purple team exercises where red and blue execute and observe ATT&CK techniques together, measure prevention, logging, alerting and response, and close gaps with tracked fixes. Use to validate security controls, test new detections, measure ATT&CK coverage, or follow up a red team or incident with collaborative testing.
---

# Purple Team Exercise

Red and blue sit together. Red runs a technique, blue checks what the controls saw, and both fix the gap before moving on. Speed of learning matters more than stealth.

## Before you start

- Get written approval, a change ticket for production testing, and a named test window.
- Tell the SOC and on-call responders. In a purple team exercise everyone knows.
- Use safe, well-known test tooling: Atomic Red Team, MITRE Caldera, or a breach-and-attack simulation platform. Never use live malware.
- Use test hosts and accounts. Snapshot or back up anything you change.

## Plan

1. Pick 10 to 30 techniques from the threat profile, CTI or a recent red team or incident report.
2. For each technique, define the procedure (the exact test), the expected control outcome (block, alert or log only), the data sources, and the blue team owner.

## Execute (one technique at a time)

1. Red runs the procedure and records the UTC time, host and account.
2. Blue answers, in order:
   - Was it prevented?
   - Was it logged, and where?
   - Did an alert fire, and with what severity and context?
   - Was it triaged correctly, and how long did each step take?
3. If there is a gap, find the root cause: no telemetry, a parsing or field-mapping problem, missing detection logic, an over-broad exclusion, or a response process failure.
4. Fix it on the spot when you can, re-run, and record the before-and-after result.
5. Run the test's cleanup and confirm nothing is left behind.

## Scoring sheet

| Technique | Procedure | Prevented | Logged | Alerted | Response OK | Gap / root cause | Fix owner | Due |
|---|---|---|---|---|---|---|---|---|

## Outputs

- An ATT&CK Navigator layer showing tested coverage before and after.
- A ticketed backlog of detection, logging and hardening fixes with owners and due dates.
- Regression tests: add each fixed technique to a recurring automated run so the detection cannot silently break.
- A retest date for open gaps.

## Cadence

Run focused exercises monthly or quarterly, plus one after every major incident, red team, or SIEM or EDR change.

## References

MITRE ATT&CK, Atomic Red Team, MITRE Caldera, the SCYTHE Purple Team Exercise Framework (PTEF), VECTR.
