import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const data = fs.readFileSync(input + "/" + name);
for (const [index, byte] of data.entries()) {
  if (byte >= 65 && byte <= 90) data[index] = byte + 32;
  else if (byte >= 97 && byte <= 122) data[index] = byte - 32;
}
fs.writeFileSync(output + "/" + name.replace(".in", ".out"), data);
