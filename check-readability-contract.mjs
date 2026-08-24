import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../client/src/index.css", import.meta.url), "utf8");
const requirements = [
  ["晨日與安夜前景色權杖", "--ink-color"],
  ["次要文字權杖", "--ink-soft-color"],
  ["金色強調權杖", "--accent-text-color"],
  ["安夜主題覆寫", '[data-theme="night"]'],
  ["鍵盤焦點樣式", ":focus-visible"],
  ["卡片夜間可辨識設定", '[data-theme="night"] .card-floating'],
];

const missing = requirements.filter(([, token]) => !css.includes(token));
for (const [name, token] of requirements) console.log(`${missing.some(([, missingToken]) => missingToken === token) ? "FAIL" : "PASS"}  ${name}`);
if (missing.length) process.exit(1);
