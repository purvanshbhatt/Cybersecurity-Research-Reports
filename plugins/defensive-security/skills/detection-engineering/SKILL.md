---
name: detection-engineering
description: Builds, tests and maintains threat detections as code (Sigma, KQL, SPL, EQL) mapped to MITRE ATT&CK, with data source validation, true positive testing and false positive tuning. Use when writing or reviewing a detection rule, converting rules between SIEMs, measuring ATT&CK coverage, or tuning noisy alerts.
---

# Detection Engineering

A detection is software. It needs requirements, tests, review, versioning and maintenance. A rule that has never been tested against a true positive is a guess.

## Lifecycle

1. **Requirement.** Start from a threat: CTI, an incident lesson, a red team gap, or an ATT&CK technique relevant to your threat profile.
2. **Data source check.** Confirm the telemetry is collected, parsed, normalized and retained long enough. Common gaps are process creation without command lines (Windows 4688 needs the command-line audit policy, or use Sysmon event 1), missing PowerShell script block logging (4104), and cloud data-access logs that are switched off.
3. **Logic.** Detect behavior, not artifacts. Climb the Pyramid of Pain: hashes and IPs are easy to change, tools and TTPs are not.
4. **True positive test.** Fire the behavior safely, for example with an Atomic Red Team test in a lab, or by replaying recorded logs. Confirm the rule matches.
5. **False positive test.** Run the rule over 7 to 30 days of production data. Read every hit.
6. **Deploy in stages.** Start in log-only or low-severity mode, tune, then promote.
7. **Document and review.** Record the rule's purpose, blind spots and triage steps. Re-test regularly, since log sources and software change.

## Rule metadata (minimum)

Title, description and rationale, ATT&CK technique IDs, data sources, severity and confidence, known false positives, triage steps or a runbook link, author, created and modified dates, and references.

## Sigma example

```yaml
title: Certutil Used to Download a File
id: 00000000-0000-0000-0000-000000000000  # generate a real UUID
status: test
description: Detects certutil.exe fetching a remote file, a common living-off-the-land download technique.
references:
  - https://attack.mitre.org/techniques/T1105/
tags:
  - attack.command-and-control
  - attack.t1105
logsource:
  category: process_creation
  product: windows
detection:
  selection_img:
    Image|endswith: '\certutil.exe'
  selection_cli:
    CommandLine|contains|all:
      - 'urlcache'
      - 'http'
  condition: selection_img and selection_cli
falsepositives:
  - Rare legitimate admin scripts; verify the parent process and the URL
level: high
```

Convert rules with `sigma-cli` (pySigma) to Splunk SPL, Microsoft Sentinel KQL, Elastic and others. Always check the field mappings for your schema (ECS, ASIM, CIM) after converting.

## Tuning rules

- Scope exclusions narrowly: a specific parent process, path and signer together, never a whole user or host.
- Give each exclusion an owner, a reason and a review date.
- Track the false positive rate and the analyst time spent on each rule. Retire or rewrite rules that never produce true positives.

## Detection as code

- Keep rules in git with peer review through pull requests.
- In CI, validate syntax, run unit tests against sample true positive and false positive events, and check that metadata is complete.
- Deploy through a pipeline and keep version history so you can roll back.

## Coverage

- Map rules to ATT&CK in an ATT&CK Navigator layer. Count a technique as covered only when a tested detection exists.
- Track data source coverage separately (for example with DeTT&CT). You cannot detect what you do not log.

## References

The Sigma specification and SigmaHQ rules, MITRE ATT&CK, the Palantir Alerting and Detection Strategy framework, Elastic detection-rules, Splunk Security Content, Atomic Red Team.
