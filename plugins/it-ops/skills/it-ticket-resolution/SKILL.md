---
name: it-ticket-resolution
description: Resolves IT helpdesk and service desk tickets methodically with triage, identity verification, structured troubleshooting, security-aware fixes, documentation and knowledge base updates following ITIL practice. Use when working IT support tickets, troubleshooting user or endpoint issues, handling access requests and password resets, processing reported phishing, or writing ticket notes and KB articles.
---

# IT Ticket Resolution

Fix the user's problem, but do not create a security problem doing it. The service desk is a favorite target for social engineering.

## 1. Triage

- **Classify** the ticket as an incident (something broke), a service request (access, software, hardware), a problem (the root cause of repeat incidents) or a change.
- **Set priority** from impact (how many users, how critical) and urgency.
- **Look for a pattern.** Many similar tickets at once may be a major incident. Link them and escalate.
- **Apply the security filter.** Route these to the security incident path, not normal troubleshooting:
  - "My account sent emails I didn't write."
  - Unexpected MFA prompts.
  - Ransom notes or files renamed en masse.
  - Antivirus or EDR alerts, or unknown software appearing.

## 2. Verify identity before any account action

Before a password or MFA reset, an access grant or an account unlock:
- Verify through a channel you already trust: a callback to the number on file, manager confirmation, or an ID check under policy.
- Never verify with details supplied in the request itself.
- Urgency, authority ("I'm the CFO, do it now") and frustration are classic pressure tactics. Slow down and follow the process.

## 3. Troubleshoot methodically

1. **Gather facts.** What exactly happens, the exact error text, when it started, what changed, and whether it affects one user or many.
2. **Check what is already known:** status pages, known errors, the knowledge base, and recent changes.
3. **Isolate.** For network issues work bottom-up: link, IP, DNS, proxy, then the application. Otherwise divide and conquer: user, device, network or service?
4. **Change one thing at a time,** and note each change.

Quick playbooks:
- **Account lockouts.** Find the source device from event 4740 on the domain controllers (often a stale credential on a phone or mapped drive). Check password expiry and the state of the MFA device.
- **VPN.** Check client version, certificate validity, DNS resolution and the MFA prompt.
- **Email delivery.** Check message trace, spam quarantine, transport rules, and SPF, DKIM and DMARC for external mail.
- **Access requests.** Get approval from the resource owner, grant least privilege with time limits where possible, and record it.

## 4. Fix safely

- Try the least invasive fix first, and back up before anything destructive.
- Changes to shared systems go through change management.
- Never disable antivirus, EDR or the firewall, grant local admin rights as a workaround, or send passwords over email or chat. Escalate instead.

## 5. Reported phishing

1. Thank the user; reporting should feel rewarded.
2. Do not click anything. Analyze the headers and links safely, then block the sender and purge the message from all mailboxes.
3. If the user clicked a link or entered credentials, reset the password, revoke sessions, check for new inbox rules and MFA methods, and escalate to the SOC.

## 6. Document and close

```
Symptom:      <what the user reported, exact error>
Cause:        <root cause, or "not determined">
Resolution:   <what fixed it>
Steps:        <actions taken, in order>
Verified:     <confirmed with user on DATE>
Follow-up:    <KB article / problem ticket / none>
```

- Confirm with the user before closing.
- Write or update a KB article for recurring issues, and open a problem ticket when the same incident repeats.
- When escalating, include everything you found so the next tier never re-asks the user.

## Communication

Use plain language and no jargon. Set expectations for when the user will hear back next, and give updates before they have to ask.

## References

ITIL 4 (incident, request, problem and change practices), Knowledge-Centered Service (KCS), NIST SP 800-63-4 for identity proofing during resets, NIST SP 800-61r3 for security incidents.
