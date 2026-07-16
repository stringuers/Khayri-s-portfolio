import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = readFileSync(new URL("../lib/content.ts", import.meta.url), "utf8");
const page = readFileSync(new URL("../app/[locale]/results/page.tsx", import.meta.url), "utf8");
const payments = readFileSync(new URL("../lib/payments.ts", import.meta.url), "utf8");

assert.match(content, /consentToPublish: false/);
assert.match(page, /Individual results vary/);
assert.match(payments, /Never store payment card data/);
assert.doesNotMatch(content, /World champion|guaranteed|100% fat loss/i);
