---
name: cloud-security-assessment
description: Assesses AWS, Azure and GCP environments for misconfiguration, identity risk and data exposure using CIS Benchmarks and provider best practices, read-only by default. Use for cloud security reviews, cloud pentest preparation, posture audits, or investigating a risky cloud configuration or IAM policy.
---

# Cloud Security Assessment

Most cloud breaches come from identity and configuration, not zero-days. Think in attack paths: exposure leads to identity, and identity leads to data.

## Before you start

- Get the client's written approval and the list of accounts, subscriptions or projects in scope. Follow the provider's penetration testing policy; denial of service and attacks on provider infrastructure are always prohibited.
- Use a dedicated read-only audit identity:
  - AWS: `SecurityAudit` plus `ViewOnlyAccess`.
  - Azure: `Reader` plus `Security Reader`.
  - GCP: `Viewer` plus `Security Reviewer`.
- Any write or exploit-style validation needs separate approval and a rollback plan.

## Review areas

**Identity (start here)**
- Root, global admin and organization admin accounts: MFA enforced, no access keys, break-glass process documented.
- Long-lived access keys and service account keys, unused credentials, and stale users.
- Wildcard actions or resources. Privilege escalation paths: for example `iam:PassRole` combined with compute creation, the ability to edit policies, or the ability to create keys for a more privileged service account.
- Cross-account trust and external identity federation conditions, and workload identity in place of static keys.

**Network exposure**
- Security groups and firewall rules open to `0.0.0.0/0` on admin or database ports, public IPs on sensitive workloads, public load balancers, and Kubernetes API servers reachable from the internet.

**Data**
- Public buckets and blobs, public or shared snapshots and images, encryption at rest, KMS key policies, and database exposure.

**Logging and detection**
- An organization-wide CloudTrail, Azure activity and Entra logs, and GCP audit logs (including data access where needed).
- Retention, immutability, and delivery to a SIEM. Threat detection services enabled.

**Compute and containers**
- IMDSv2 enforced, no secrets in user data or environment variables, registry exposure, Kubernetes RBAC, pod security, and network policies.

**Guardrails**
- AWS SCPs, Azure Policy and GCP Organization Policy preventing the worst misconfigurations before they happen.

**Infrastructure as code**
- Scan Terraform, CloudFormation and Bicep. Check that state files are protected; they often contain secrets.

## Tools

Prowler, ScoutSuite and Steampipe for posture. AWS Security Hub, Microsoft Defender for Cloud and Google Security Command Center as native views. PMapper or Cartography for IAM attack-path graphs. Checkov and Trivy for IaC.

## Findings and fixes

- Group findings into attack paths. For example: a public instance with SSRF reaches the instance role, which can read all S3 buckets.
- Give each fix as an IaC change plus a preventive guardrail, not only a console click. This stops the issue from coming back.
- Map each finding to the CIS Benchmark control and to ATT&CK for Cloud.

## References

CIS Benchmarks for AWS, Azure and GCP, the AWS Well-Architected Security Pillar, the Microsoft cloud security benchmark, the Google Cloud security foundations blueprint, MITRE ATT&CK Cloud, CSA CCM.
