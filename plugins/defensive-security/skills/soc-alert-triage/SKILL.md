---
name: soc-alert-triage
description: Triages SOC alerts from SIEM, EDR, email and cloud tools into true positive, benign true positive or false positive using evidence, enrichment and clear escalation criteria. Use when investigating an alert, working a SOC queue, writing a triage note, or deciding whether to escalate to incident response.
---

# SOC Alert Triage

An alert is a hypothesis, not a fact. Prove or disprove it with evidence, quickly, and write it down so the next analyst can pick it up without asking you anything.

## Workflow

1. **Read the rule.** Know exactly what fired and why. Read the detection logic. "Suspicious PowerShell" is not enough; know which condition matched.
2. **Identify the entities.** Collect the user, host, IP, process, file hash, mailbox and cloud identity. Check the asset's criticality and the user's role: executive, admin, service account or contractor.
3. **Enrich.** Check reputation (internal intelligence, VirusTotal, AbuseIPDB), ASN and geolocation, and how often this entity is seen in the environment. Look for change tickets explaining the activity, and identity context such as the MFA method, device and usual locations.
4. **Pivot in time.** Look at activity from one hour to 24 hours either side of the event: the process tree (parent, children, full command lines), network connections, authentication events, file writes, and email delivery and clicks.
5. **Check the neighborhood.** Find other alerts on the same user, host or indicator, and the same indicator on other hosts.
6. **Decide.** Classify as a true positive, a benign true positive (real but authorized activity) or a false positive, with a confidence level and a severity.
7. **Act.** Escalate to incident response with your triage note, or close with a written rationale. If a false positive recurs, send it to detection engineering with evidence for tuning.

## Playbook notes by alert type

- **Phishing.** Check headers (SPF, DKIM, DMARC, the true sender and reply-to). Detonate URLs and attachments in a sandbox, never on your workstation. Search mail logs for every recipient and everyone who clicked, and purge the message across mailboxes.
- **Suspicious sign-in.** Rule out VPN or proxy egress before calling impossible travel. Look for MFA fatigue (repeated push prompts), new devices, legacy authentication, and token replay (a session used from a new IP or ASN without a new sign-in).
- **Endpoint or EDR.** Check the process tree, signer, hash prevalence and file path. Look for persistence (services, scheduled tasks, Run keys) and network beaconing. Treat living-off-the-land binaries (`rundll32`, `regsvr32`, `mshta`, `certutil`, `bitsadmin`) with unusual arguments or parents as suspicious.
- **PowerShell.** Decode encoded commands in an isolated tool. Use script block logging (event 4104) to see what really ran.
- **Data loss.** Compare volume against the user's baseline, check the destination and the business context, and check whether the user has resigned or is leaving.
- **Cloud control plane.** Treat new access keys, policy changes, disabled logging, and changes to MFA or federation as high severity by default.

## Escalate immediately (do not finish triage alone)

- Confirmed compromise of a privileged or admin account.
- Lateral movement, or credential dumping signs such as LSASS access.
- Ransomware precursors: shadow copy deletion, backup tampering, mass file renames, security tooling disabled.
- Confirmed data exfiltration, or any crown-jewel asset involved.

## Triage note template

```
Alert:        <name / ID / time UTC>
Summary:      <1-2 sentences on what happened>
Entities:     <user, host, IP, hash, ...>
Evidence:     <queries run and key results>
Verdict:      <TP | BTP | FP>, confidence <low|med|high>, severity <...>
Actions:      <what you did, e.g. host isolated per runbook RB-12>
Next steps:   <escalation / owner / follow-up>
Tuning:       <suggested change if FP, with evidence>
```

## Rules

- Take containment actions only within your runbook authority. Get approval for anything else.
- Preserve evidence. Do not run ad-hoc tools on a suspect host without incident response guidance.
- Never close an alert as a false positive without evidence that explains it.

## References

NIST SP 800-61r3, MITRE ATT&CK, MITRE D3FEND, the SANS incident handler's handbook.
