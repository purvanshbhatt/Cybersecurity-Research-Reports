---
name: threat-hunting
description: Runs hypothesis-driven and baseline threat hunts using the PEAK framework and MITRE ATT&CK to find attacker activity that evaded existing detections, then turns findings into detections and visibility fixes. Use when planning or running a hunt, searching telemetry for hidden compromise, or acting on new threat intelligence.
---

# Threat Hunting

Hunting assumes the existing detections missed something. A hunt that finds nothing still pays off if it yields a new detection, closes a visibility gap, or documents a baseline.

## Hunt types (PEAK)

- **Hypothesis-driven.** "An adversary is using scheduled tasks for persistence on our servers." The hypothesis comes from CTI, ATT&CK or crown-jewel analysis.
- **Baseline.** Learn what normal looks like and investigate the outliers.
- **Model-assisted.** Use statistics or ML to surface anomalies for a human to examine.

## Process

1. **Prepare.** Write the hypothesis, the ATT&CK techniques involved, the data sources needed, the scope (hosts, timeframe) and the stop criteria. Confirm the data actually exists.
2. **Execute.** Query, then use stacking (count occurrences and investigate the rare ones), frequency and timeline analysis, and visualization. Pivot on anything odd.
3. **Act.**
   - Found malicious activity: escalate to incident response now.
   - Found a detectable pattern: hand it to detection engineering as a rule.
   - Found missing telemetry: log it as a visibility gap with an owner.
4. **Document.** Record the result even if nothing was found.

## Hunt ideas that pay off

- **Process lineage.** Rare parent-to-child pairs, such as an Office application spawning a shell, or a web server process spawning a command interpreter.
- **Persistence.** New services, scheduled tasks, Run keys, WMI event subscriptions, startup folder items, and on Linux new cron entries, systemd units and SSH `authorized_keys` changes.
- **Credential access.** Unusual processes opening LSASS, and access to NTDS.dit or the SAM hive.
- **Authentication.** Service accounts logging on interactively, NTLM where Kerberos is expected, one account authenticating to many hosts, and logons outside normal hours for that identity.
- **Network.** Beaconing (regular intervals with small jitter), rare external destinations, long-lived connections, high-entropy DNS names, and large or unusual TXT queries.
- **Living off the land.** Script hosts and system binaries with unusual arguments or network activity.
- **Cloud.** New IAM users or keys from unusual IPs, permission changes followed by data access, mass downloads, and logging configuration changes.

## Stacking, briefly

Group a field across the fleet (for example the scheduled task name and action), count each value, and sort ascending. Attackers usually live in the long tail. Investigate the values seen on one to three hosts first.

## Hunt record template

```
Hypothesis:     <...>
ATT&CK:         <technique IDs>
Data sources:   <...>  Scope/time: <...>
Queries:        <saved, versioned>
Findings:       <malicious | benign anomalies | none>
Outcome:        <escalated IR-#### | detection DET-#### | visibility gap GAP-####>
```

## Metrics

Count the hunts completed, the detections created, the visibility gaps closed, and the incidents found. Do not count hours spent.

## References

PEAK (Splunk SURGe), TaHiTI, MITRE ATT&CK, the OTRF ThreatHunter-Playbook, the SANS threat hunting surveys.
