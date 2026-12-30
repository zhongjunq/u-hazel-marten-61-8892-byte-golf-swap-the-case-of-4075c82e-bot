import fs from "fs";
const name = fs.readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
const bytes = fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + "/" + name);
for (const index in bytes) {
  const code = bytes[index];
  if ((code | 32) >= 97 && (code | 32) <= 122) bytes[index] = code ^ 32;
}
fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + "/" + name.replace(".in", ".out"), bytes);
