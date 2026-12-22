// INTENTIONAL TEST FIXTURE: public AWS example key used only to demonstrate Gitleaks detection.
// This is not a real credential; remove from this demonstration branch after evidence capture.
const awsExampleKey = "AKIAIOSFODNN7EXAMPLE";
const config = {
  serviceName: process.env.SERVICE_NAME || "secure-pipeline-demo",
  apiToken: process.env.API_TOKEN || ""
};

module.exports = config;
