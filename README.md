# Secure CI/CD Pipeline Assignment

**Student:** Abenezer Biruk  
**Student ID:** ETS005516

## Repository
https://github.com/Xoprmk/secure-pipeline-assignment-ETS005516

## Security controls implemented
- Build job installs dependencies and runs Node syntax smoke checks.
- Gitleaks scans repository history for committed credentials.
- Semgrep uses `p/security-audit` against application source.
- Trivy hard gate fails on CRITICAL/HIGH findings (unfixed findings excluded); separate soft gate reports MEDIUM/LOW and uploads JSON artifact.
- Checkov assesses Terraform. S3 public-access-block controls and default AES256 server-side encryption are enabled.
- OWASP ZAP baseline DAST job depends on `build` using `needs: build` and scans the running local test service.

## Security policy
See [security-policy.yaml](security-policy.yaml). The example CVE exception is time-limited and must be verified for applicability; it is a policy example, not a claim that the CVE was detected or applicable.

## Evidence
Use real GitHub Actions run links and screenshots. Do not represent simulated findings or example screenshots as live CI evidence.
