import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reply =
  "You win every morning and still act surprised — give me nine minutes to lose with dignity.";
const characters = [...reply].length;
if (characters > 159) throw new Error(`reply is ${characters} characters; gate is 160 with newline`);
if (reply.includes("\n")) throw new Error("reply must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${reply}\n`);
