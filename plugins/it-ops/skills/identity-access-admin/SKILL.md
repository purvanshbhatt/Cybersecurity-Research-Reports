---
name: identity-access-admin
description: Administers identity and access securely across Active Directory, Entra ID, Okta and cloud IAM with least privilege, phishing-resistant MFA, privileged access management, joiner-mover-leaver processes and access reviews. Use for account provisioning and deprovisioning, privileged access design, MFA and conditional access rollouts, AD hygiene, or access review campaigns.
---

# Identity and Access Administration

Identity is the perimeter. Most breaches use a valid account at some point, so every grant should be justified, time-bound where possible, and reviewed.

## Joiner, mover, leaver

- **Joiner.** Provision from the HR system of record through role-based access (SCIM where possible). Give no access beyond the role without an approved request.
- **Mover.** Remove the old role's access when adding the new one. This is the step most often missed, and it is how privilege creep happens.
- **Leaver.** Disable the account within hours of termination, revoke sessions and tokens, recover devices, transfer data ownership, and remove the user from groups and apps not covered by SSO. Disable first, then delete after the retention period.

## Authentication

- Use phishing-resistant MFA (FIDO2 security keys, passkeys, Windows Hello for Business). Roll it out to admins first, then everyone.
- Block legacy authentication. Use number matching for push MFA.
- Use conditional access based on device compliance, location and sign-in risk.
- **Help desk resets are a top attack path.** Before any password or MFA reset, verify identity by calling back a number already on file, or with manager confirmation or an ID check under policy. Never verify using only details supplied in the request.

## Privileged access

- Give admins separate admin accounts, with no email or browsing on them.
- Use a tiered model. Tier 0 (domain controllers, the identity provider, PKI, backup systems) is managed only from Tier 0 or from privileged access workstations.
- Use just-in-time elevation (for example Entra PIM). Allow no standing global admins beyond break-glass.
- Keep two break-glass accounts, protected with hardware keys, excluded from conditional access but alerted on any use, and tested regularly.
- Service accounts: prefer gMSAs and managed identities. Deny interactive logon, give each an owner, and rotate secrets.

## Active Directory hygiene

Look for stale users and computers, "password never expires" flags, unconstrained delegation, unexpected AdminSDHolder-protected accounts, and an old `krbtgt` password. Put admins in the Protected Users group. Assess regularly with PingCastle or Purple Knight.

## Access reviews

- Review privileged roles and sensitive applications quarterly, and everything else yearly.
- The resource owner certifies. Rubber-stamping is a finding, so track the revocations actually made.
- Keep evidence: the review date, the reviewer, decisions, and proof the removals were done.

## Monitor and alert on

Changes to privileged groups and roles, new MFA methods or MFA resets, OAuth app consent grants, new federation or trust settings, risky sign-ins, and any break-glass use.

## Handling an access request

1. Verify the requester's identity and the approval from the resource owner.
2. Grant least privilege, time-bound where possible.
3. Record the request, approval and change in the ticket.

## References

NIST SP 800-63-4, the CISA phishing-resistant MFA guidance, the Microsoft enterprise access model, CIS Controls 5 and 6, NIST SP 800-53r5 AC and IA families.
