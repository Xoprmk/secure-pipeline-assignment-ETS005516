const http = require("node:http");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (request.url.startsWith("/debug")) {
    // INTENTIONAL DEMO VULNERABILITY: unsafe eval for SAST evidence; do not merge.
    const debugResult = eval(request.url.slice(6));
    response.writeHead(200);
    response.end(String(debugResult));
    return;
  }

  if (request.url === "/health") {
    response.writeHead(200);
    response.end("ok\n");
    return;
  }

  response.writeHead(200);
  response.end("Secure CI/CD training application\n");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Training app listening on port ${port}`);
});
