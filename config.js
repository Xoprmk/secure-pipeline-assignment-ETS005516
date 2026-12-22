// INTENTIONAL SYNTHETIC FIXTURE: fake AWS-style access key for Gitleaks demonstration only.
// This value is fabricated and not a real credential. Do not merge this demo branch.
const awsExampleKey = "AKIA1234567890ABCDEF";
const config = {
  serviceName: process.env.SERVICE_NAME || "secure-pipeline-demo",
  apiToken: process.env.API_TOKEN || ""
};

module.exports = config;
