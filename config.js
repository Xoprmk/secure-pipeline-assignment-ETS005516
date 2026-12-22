// Read configuration from the environment; do not hard-code credentials.
const config = {
  serviceName: process.env.SERVICE_NAME || "secure-pipeline-demo",
  apiToken: process.env.API_TOKEN || ""
};

module.exports = config;
