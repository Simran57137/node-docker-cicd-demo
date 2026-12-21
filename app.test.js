
const assert = require("node:assert");
const { getMessage } = require("./app");

assert.strictEqual(
  getMessage(),
  "Welcome to CI/CD Training!"
);

console.log("All tests passed!");
