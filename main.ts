import fs from "fs";
const file = fs.readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
fs.writeFileSync(
  process.env.MAKEFUN_OUTPUT_DIR + "/" + file.replace(".in", ".out"),
  fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + "/" + file).map((value) =>
    (value | 32) >= 97 && (value | 32) <= 122 ? value ^ 32 : value
  )
);
