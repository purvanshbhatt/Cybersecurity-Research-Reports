---
name: system-hardening
description: Hardens Linux, Windows and macOS servers and endpoints against CIS Benchmarks and DISA STIGs with safe, staged, reversible changes, patch management and verification. Use for building secure baselines, hardening a server, reviewing configuration drift, planning patching, or remediating configuration findings.
---

# System Hardening

Harden from a documented baseline, change in stages, and keep a way back. A hardening change that locks out admins or breaks production gets rolled back, and then nobody hardens again.

## Principles

- Pick one baseline per system role. CIS Level 1 is the default; use Level 2 or a STIG where risk or regulation requires it.
- Test in staging, roll out in rings (pilot, then broad), and keep a rollback for every change.
- Enforce through configuration management (Ansible, Group Policy, Intune, DSC), not hand edits, so drift gets corrected.
- Verify with a scanner (CIS-CAT, OpenSCAP, Lynis) and record exceptions with a reason and an owner.

## Before changing anything

- Take a snapshot or backup and open a change ticket with a maintenance window.
- Keep out-of-band access, such as a console, and keep an existing SSH or RDP session open while you test new access settings.

## Linux checklist

- Automatic security updates (`unattended-upgrades` or `dnf-automatic`) or a managed patch cycle.
- Minimal packages and services. Disable or remove what the role does not need.
- SSH: keys only (`PasswordAuthentication no`), `PermitRootLogin no`, access limited with `AllowGroups`, and modern ciphers and key exchange.
- `sudo` with least privilege and logging. No shared root password.
- A host firewall that denies by default (nftables, firewalld or ufw).
- SELinux or AppArmor in enforcing mode.
- `/tmp` and `/dev/shm` mounted with `nodev,nosuid,noexec` where workloads allow.
- Kernel `sysctl` settings: `kernel.kptr_restrict`, `kernel.dmesg_restrict`, `net.ipv4.conf.all.rp_filter=1`, and `accept_redirects=0`.
- auditd rules for identity, privilege and sensitive file changes. Persistent journald, forwarded to a SIEM.
- Time synchronization, correct permissions on sensitive files, and file integrity monitoring (AIDE).

## Windows checklist

- Patching through WSUS, Intune or Configuration Manager with defined rings.
- No local admin rights for users. Windows LAPS for local administrator passwords.
- Credential Guard, LSA protection (`RunAsPPL`) and WDigest disabled.
- Microsoft Defender with tamper protection and Attack Surface Reduction rules.
- SMBv1 removed, SMB signing required, and LLMNR and NBT-NS disabled.
- PowerShell script block and module logging. Application control with WDAC or AppLocker where feasible.
- An advanced audit policy that matches your detections, and the firewall on for all profiles.
- BitLocker, RDP restricted with Network Level Authentication, and the Print Spooler disabled on servers that do not print, especially domain controllers.

## macOS checklist

FileVault, Gatekeeper, SIP enabled, the application firewall on, automatic updates, MDM-enforced configuration profiles, and standard (non-admin) user accounts.

## Patch management

1. Keep an accurate inventory.
2. Patch monthly, plus out-of-band for actively exploited (KEV-listed) vulnerabilities.
3. Roll out in rings: test, pilot, broad.
4. Track reboot compliance and verify patch state with scans.

## Pitfalls

- Applying a full Level 2 or STIG baseline blindly and breaking applications.
- Locking yourself out of SSH or RDP.
- Hardening without logging. You cannot see what you blocked.
- Changes with no rollback plan.

## References

CIS Benchmarks, DISA STIGs, the Microsoft Security Baselines, the NSA and CISA hardening guidance, NIST SP 800-123, NIST SP 800-40r4.
