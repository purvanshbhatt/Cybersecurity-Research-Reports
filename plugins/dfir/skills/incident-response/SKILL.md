---
name: incident-response
description: Leads cybersecurity incident response from detection through containment, eradication, recovery and lessons learned using NIST SP 800-61r3, with severity triage, decision logs, stakeholder communication, and ransomware, BEC and cloud playbooks. Use when handling a live or suspected security incident, writing IR playbooks, or running a tabletop exercise.
---

# Incident Response

In an incident, calm structure beats heroics. Assign roles, log every decision, preserve evidence, and contain with intent rather than in panic.

## First hour

1. **Declare.** Open an incident record, set a provisional severity, and assign an Incident Commander. The IC coordinates and does not do hands-on analysis.
2. **Communicate out of band.** Open a war room on a channel the attacker cannot see. Assume email, chat and SSO may be compromised.
3. **Start two logs:** a timeline of events and a decision log (UTC time, decision, who decided, why).
4. **Preserve before you change.** Capture volatile evidence (memory, live connections) and secure logs before containment wipes them, unless destructive activity is under way right now.
5. **Scope.** Answer what is affected, how they got in, whether they are still active, and what data is at risk.

## Example severity matrix

| Severity | Example | Response |
|---|---|---|
| SEV1 | Ransomware spreading, domain admin compromise, confirmed sensitive data theft | All hands, executives and legal notified now |
| SEV2 | Confirmed compromise of a server or privileged account, contained scope | IR team now, leadership briefed same day |
| SEV3 | Single workstation malware, contained phishing compromise | IR on-call, normal hours |
| SEV4 | Policy violation, blocked attempt | SOC handles |

## Lifecycle (NIST SP 800-61r3 with CSF 2.0 functions)

- **Analyze and scope.** Sweep the whole estate for the indicators. Find patient zero and the initial access vector, estimate dwell time, and list every account, host and dataset touched.
- **Contain.**
  - Short term: isolate hosts through EDR, disable accounts and revoke their sessions and tokens, and block indicators at the edge.
  - Long term: segment the network and stand up clean rebuild paths.
  - If the attacker may be watching, contain everything in one coordinated action. Containing piece by piece warns them and leads to a scramble.
- **Eradicate.** Remove every persistence mechanism found, patch or close the entry vector, and rotate credentials. For a domain compromise this includes resetting the `krbtgt` password twice, with replication time in between.
- **Recover.** Restore from backups verified to be clean and taken before the compromise date. Bring systems back in phases with heightened monitoring, and define what "recovered" means before you start.
- **Learn.** Hold a blameless post-incident review within two weeks. Record the root cause, what worked and what did not, and action items with owners and dates.

## Communications and obligations

- Bring in legal counsel early. They can preserve privilege and they decide on notifications.
- Common notification clocks (legal confirms which apply):
  - GDPR: 72 hours to the supervisory authority.
  - NIS2: a 24-hour early warning.
  - US SEC: Form 8-K within four business days of determining materiality.
  - HIPAA: up to 60 days.
  - State breach laws vary.
- Notify the cyber insurer early. Policies often require using their panel vendors.
- Consider law enforcement, for example the FBI through IC3, CISA, or the national CERT.
- Share facts, not speculation, and only through approved spokespeople.

## Playbook notes

- **Ransomware.** Isolate affected segments and protect the backups first. Identify the strain, and check for data theft before encryption (double extortion). Any payment decision belongs to executives, legal and the insurer, including a sanctions screen (OFAC).
- **Business email compromise.** Check inbox and forwarding rules, OAuth app consents and sign-in logs. Revoke sessions and reset credentials and MFA. For fraudulent wires, contact the bank's fraud team within hours and file with IC3 to engage the Recovery Asset Team.
- **Cloud credential compromise.** Revoke keys and sessions, review audit logs for every action taken with the identity, and hunt for backdoor users, keys, roles and federation changes.
- **Insider.** Involve HR and legal before any action. Preserve evidence quietly.

## Do not

- Power off machines by reflex. You lose memory evidence; isolate them instead.
- Discuss the incident on channels that may be compromised.
- Wipe or rebuild before evidence is preserved and scope is understood.
- Declare the incident over before eradication is verified.

## Final report outline

Executive summary, timeline, scope and impact, root cause, response actions, evidence references, lessons learned, and action items.

## References

NIST SP 800-61r3 (2025), NIST CSF 2.0, the CISA Federal Incident and Vulnerability Response Playbooks, the SANS PICERL model, the FIRST CSIRT Services Framework.
