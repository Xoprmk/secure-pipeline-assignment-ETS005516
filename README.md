# Secure CI/CD Pipeline Assignment

**Student:** Abenezer Biruk  
**Student ID:** ETS005516

## Repository
https://github.com/Xoprmk/secure-pipeline-assignment-ETS005516

## Security controls implemented
- Build job installs dependencies and runs Node.js syntax smoke checks.
- Gitleaks scans repository history for committed credentials.
- Semgrep runs the `p/security-audit` ruleset plus the repository's `.semgrep/rules.yml` custom rule for unsafe `eval` patterns.
- Trivy hard gate fails on CRITICAL/HIGH findings; separate soft gate reports MEDIUM/LOW and uploads JSON. Lodash is pinned by lockfile at patched version 4.18.1.
- Checkov assesses Terraform. S3 public access is blocked; versioning, lifecycle cleanup/expiration, and AWS KMS default encryption are configured. Three out-of-scope checks are explicitly listed in the policy with rationale.
- OWASP ZAP baseline DAST job depends on `build` using `needs: build` and scans the running local test service.

## Security policy
See [security-policy.yaml](security-policy.yaml). The CVE exception is a time-limited classroom example and must be verified for applicability; it is not a claim that the CVE was detected or applicable.

## Evidence
Use real GitHub Actions run links and screenshots. Do not represent simulated findings or example screenshots as live CI evidence.
