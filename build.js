const fs = require("node:fs");
const { getMessage } = require("./app");

fs.mkdirSync("dist", { recursive: true });

const html = `<!DOCTYPE html>
<html>
<head>
  <title>CI/CD Demo</title>
</head>
<body>
  <h1>${getMessage()}</h1>
  <p>Built by npm, served by Docker.</p>
</body>
</html>`;

fs.writeFileSync("dist/index.html", html);

console.log("Build completed successfully!");
