# Secure CI/CD Pipeline Assignment

**Student:** Abenezer Biruk  
**Student ID:** ETS005516

## Project objective

Build a CI/CD workflow that checks application code and infrastructure configuration for common security risks before changes are accepted.

## Planned security checks

- **Gitleaks** — detect accidentally committed secrets.
- **Semgrep** — perform static application security analysis.
- **Trivy** — scan dependencies, filesystems, and infrastructure configuration.
- **Checkov** — assess infrastructure-as-code configuration.
- **OWASP ZAP** — run a baseline dynamic scan against a running test application.

## Repository structure

The workflow and supporting application, policy, and infrastructure files will be added in the next commits.

## Important

Use synthetic test values only. Never commit real passwords, API keys, tokens, or cloud credentials.

## Evidence

Add genuine GitHub Actions run links and screenshots after the workflow has been executed. Do not present example output as a successful scan.
