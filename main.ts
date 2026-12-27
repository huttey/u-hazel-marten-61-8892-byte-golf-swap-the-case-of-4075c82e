import fs from "node:fs";
const file = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + file, "utf8");
const output = input.replace(/[a-zA-Z]/g, (char) =>
  char === char.toLowerCase() ? char.toUpperCase() : char.toLowerCase());
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", output);
