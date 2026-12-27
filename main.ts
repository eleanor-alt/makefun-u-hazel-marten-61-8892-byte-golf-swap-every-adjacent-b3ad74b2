import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const input = readFileSync("/input/" + file, "utf8");
const output = input.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + file.replace(".in", ".out"), output);
