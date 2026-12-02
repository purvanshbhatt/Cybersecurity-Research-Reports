---
name: supply-chain-security
description: Secures the software supply chain with dependency and SCA scanning, SBOMs, build provenance and signing (SLSA, Sigstore), secrets scanning, CI/CD hardening and safe dependency upgrade practice. Use when reviewing dependencies or a vulnerable package alert, generating or consuming SBOMs, hardening build pipelines, or responding to a compromised package.
---

# Software Supply Chain Security

Most of the code you ship was written by someone else, and your pipeline holds the keys to production. Know what you ship, prove how it was built, and give the build as little power as possible.

## Threats

- Malicious or compromised dependencies: typosquats, maintainer account takeover, malicious updates.
- Dependency confusion between private and public package names.
- Compromised CI/CD: stolen pipeline secrets, poisoned pipeline execution from untrusted pull requests.
- Tampered artifacts or registries, and leaked secrets in code or logs.

## Controls

**1. Inventory**
- Generate an SBOM (CycloneDX or SPDX) for each build with Syft or cdxgen, and store it alongside the artifact.

**2. Software composition analysis**
- Scan with OSV-Scanner, Trivy or Grype, and use Dependabot or Renovate for updates.
- Triage by reachability, CISA KEV and EPSS, not by CVSS alone.
- Publish VEX statements for vulnerabilities that do not affect you, with a justification.

**3. Dependency hygiene**
- Commit lockfiles, pin versions and verify integrity hashes.
- Vet new dependencies before adding them: maintainers, project age, activity, OpenSSF Scorecard, and install scripts.
- Prevent dependency confusion with scoped or private namespaces and registry configuration that never falls back to the public registry for internal names.
- Consider a short cooldown before adopting brand-new releases. Malicious versions are often caught within days.

**4. Build integrity**
- Aim for SLSA build levels: ephemeral, isolated builders and signed provenance attestations.
- Sign artifacts and container images with Sigstore `cosign`, and verify signatures at deploy time (for example with an admission controller).

**5. CI/CD hardening (GitHub Actions examples)**
- Give tokens read-only permissions by default (`permissions: contents: read`) and grant writes per job.
- Use OIDC federation to the cloud instead of long-lived keys.
- Pin third-party actions to a full commit SHA, not a tag.
- Never check out and run untrusted fork code in `pull_request_target` or other privileged workflows.
- Protect branches with required reviews, use CODEOWNERS for pipeline files, and require approval for production deploys.

**6. Secrets**
- Scan pre-commit and in CI with gitleaks or trufflehog, and enable push protection.
- Treat any leaked secret as compromised. Rotate it immediately; rewriting git history is not enough.

## Responding to a compromised package

1. Find where it is used: query the SBOMs and lockfiles across repositories.
2. Pin to the last known-good version or remove the package.
3. If the malicious version ran anywhere (install scripts on developer machines or CI), treat those environments as compromised. Rotate CI secrets, cloud credentials and developer tokens, and hunt for the indicators published in the advisory.
4. Track the advisory until it is resolved, and add a detection or policy to stop a recurrence.

## References

SLSA, OpenSSF Scorecard, OpenSSF S2C2F, NIST SP 800-218 (SSDF), the CISA SBOM resources, CycloneDX, SPDX, Sigstore, OSV, the OWASP Top 10 CI/CD Security Risks.
