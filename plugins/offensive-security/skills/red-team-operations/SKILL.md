---
name: red-team-operations
description: Plans and runs authorized, objective-based red team and adversary emulation engagements mapped to MITRE ATT&CK, with white-cell control, deconfliction and detection-focused reporting. Use when an organization wants to test its detection and response against a realistic threat under a signed red team agreement.
---

# Red Team Operations

A pentest asks "what is vulnerable?". A red team asks "would we notice and stop a real adversary pursuing our worst-case objective?". The deliverable is better detection and response, not a list of bugs.

## Prerequisites (no exceptions)

- A signed red team agreement and rules of engagement, reviewed by legal, with an executive sponsor.
- A white cell: a small group of trusted agents who know the exercise is running.
- A deconfliction process. The SOC can ask a trusted agent "is this you?" without the exercise being blown, and real incidents always take priority.
- An authorization letter the operators carry, plus an emergency stop procedure and contacts available 24/7 during the window.
- Separate written approval for social engineering and physical testing, including the jurisdictions involved and the rules for employee data.
- Hard limits: no destructive actions, no real customer data leaving the environment, no live malware taken from the wild, and no actions against third parties.

## Planning

1. **Threat profile.** Use cyber threat intelligence to pick the adversaries that realistically target this organization and sector. Copy their behavior, not their brand.
2. **Objectives.** Define concrete flags tied to business risk. For example: read a planted test record in the payments database, or gain admin on the identity provider.
3. **Emulation plan.** Map each step to ATT&CK tactics and techniques. Start from public plans where they fit, such as the MITRE CTID Adversary Emulation Library. Decide which phases are assumed (for example, an assume-breach start from a provided workstation) to spend time where detection matters.
4. **Infrastructure.** Use dedicated, licensed or open-source frameworks (for example, MITRE Caldera or a commercial C2 under license). Keep it attributable to the engagement and fully logged, and tear it down afterwards.
5. **Success measures.** Time to detect, time to respond, whether alerts fired, and whether escalation and containment worked.

## Execution

- Stay inside the RoE. When unsure, ask the white cell before acting.
- Log every action with a UTC timestamp, host, account, technique ID and outcome. This log becomes the ground truth the blue team scores itself against.
- Use planted test data (canary records, marker files) to prove access. Never take real data out.
- If the blue team detects and contains you, that is a successful result. Record it, then agree with the white cell whether to resume from a new starting point.
- Pause immediately when deconfliction is invoked or when you see signs of a real intrusion.

## Social engineering ethics

Get approval for every pretext from the white cell and HR. Avoid lures that exploit fear about health, layoffs or bonuses unless leadership signs off. Report results in aggregate; never name and shame individuals.

## Reporting

1. Executive summary: was the objective reached, and was the activity detected and stopped?
2. Attack path narrative with timestamps.
3. ATT&CK heatmap showing, for each technique, whether it was prevented, detected, alerted on, or missed.
4. Detection gaps. For each gap, name the missing telemetry, the analytic to build, and its owner.
5. Response observations: escalation speed, playbook gaps, communication.
6. Recommended purple team follow-up to close each gap (see `purple-team-exercise`).

## References

MITRE ATT&CK, the CTID Adversary Emulation Library, TIBER-EU, CBEST, the DORA TLPT guidance, NIST SP 800-115.
