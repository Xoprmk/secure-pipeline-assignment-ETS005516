# Secure CI/CD Pipeline Assignment

**Student:** Abenezer Biruk  
**Student ID:** ETS005516

## Repository
https://github.com/Xoprmk/secure-pipeline-assignment-ETS005516

## Security controls implemented
- Build job installs dependencies and runs Node syntax smoke checks.
- Gitleaks scans repository history for committed credentials.
- Semgrep uses `p/security-audit` against application source.
- Trivy hard gate fails on CRITICAL/HIGH findings; separate soft gate reports MEDIUM/LOW and uploads a JSON artifact. The project uses patched lodash 4.17.21 as a dependency demonstration.
- Checkov assesses Terraform. S3 public access is blocked; versioning, a lifecycle rule, and AWS KMS default encryption are configured. Three Checkov checks outside the demonstration's provisioned scope are explicitly listed in the policy with rationale.
- OWASP ZAP baseline DAST job depends on `build` using `needs: build` and scans the running local test service.

## Security policy
See [security-policy.yaml](security-policy.yaml). The CVE exception is a time-limited classroom example and must be verified for applicability; it is not a claim that the CVE was detected or applicable.

## Evidence
Use real GitHub Actions run links and screenshots. Do not represent simulated findings or example screenshots as live CI evidence.
