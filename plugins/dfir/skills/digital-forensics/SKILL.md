---
name: digital-forensics
description: Performs forensically sound evidence acquisition and analysis of Windows, Linux, macOS, memory and cloud artifacts with chain of custody, timelines and defensible findings. Use when collecting or analyzing evidence for an incident, investigating a compromised host, building a forensic timeline, or writing a forensic report.
---

# Digital Forensics

Every conclusion must survive cross-examination. Work on verified copies, document every step, and back each finding with more than one artifact.

## Principles

- **Order of volatility (RFC 3227).** Collect CPU and memory first, then network state and running processes, then disk, then remote logs and backups.
- **Integrity.** Hash originals and copies with SHA-256, and analyze only the copies.
- **Chain of custody.** Record who collected what, when, how, where it is stored, and every handoff.
- **Documentation.** Record the tools and versions used, the commands run, and the timestamps along with the time zone of each source.
- **Facts versus opinion.** State what the artifact shows, then your interpretation and your confidence in it.
- **Legal.** If litigation or law enforcement is possible, involve counsel before collecting.

## Acquisition

- **Memory.** WinPmem or the EDR's memory capture on Windows, AVML or LiME on Linux.
- **Triage collection.** KAPE or Velociraptor on Windows, UAC on Linux, macOS and other Unix systems. This is fast and enough for most incidents.
- **Full disk.** E01 images with FTK Imager or `ewfacquire`. Use a hardware write blocker for physical media.
- **Cloud.** Snapshot volumes, export audit logs before their retention runs out, and preserve the IAM state.
- Verify every acquisition hash and record it on the custody form.

## Key Windows artifacts

- **Program execution.** Prefetch, Amcache, SRUM, BAM/DAM. ShimCache proves presence only; it does not prove execution on modern Windows.
- **Persistence.** Run and RunOnce keys, services (System event 7045), scheduled tasks, WMI subscriptions, startup folders.
- **File and folder activity.** `$MFT`, `$UsnJrnl`, LNK files, Jump Lists, Shellbags, recycle bin.
- **Event logs.**
  - Security: 4624 and 4625 (logon), 4672 (special privileges), 4688 (process creation), 4720 and 4732 (account created, added to group).
  - PowerShell: 4104.
  - RDP: TerminalServices 1149, 21 and 25.
  - Sysmon, if deployed.
- **Browser** history, downloads and cache.

## Linux and macOS artifacts

- **Linux.** `auth.log` or `secure`, `journalctl`, `wtmp` and `btmp`, shell history (easily erased, so absence proves nothing), cron, systemd units, `/tmp` and `/dev/shm`, auditd, SSH `authorized_keys`, and package manager logs.
- **macOS.** Unified logs, LaunchAgents and LaunchDaemons, FSEvents, quarantine events, TCC database, and login items.

## Memory analysis (Volatility 3)

Start with `windows.pstree`, `windows.cmdline`, `windows.netscan`, `windows.malfind` and `windows.dlllist`. Look for processes with odd parents or paths, injected code, unexpected network connections, and credential-theft tooling.

## Timeline

1. Build a super timeline with Plaso (`log2timeline` and `psort`) and review it in Timesketch.
2. Anchor on a known-bad event, such as an alert time or a malicious file, and work outward in both directions.
3. Reconstruct the attack: initial access, execution, persistence, privilege escalation, lateral movement, and actions on objectives.
4. Corroborate each key event with at least two independent artifacts.

## Report outline

Scope and questions asked, evidence list with hashes, methodology, tools and versions, findings with a timeline, conclusions with confidence levels, limitations, and an appendix of custody records.

## References

NIST SP 800-86, RFC 3227, ISO/IEC 27037, the SANS DFIR posters, Volatility 3, Plaso and Timesketch, Velociraptor.
