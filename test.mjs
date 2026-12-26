import { readFileSync } from "node:fs";
import assert from "node:assert";
const html = readFileSync(new URL("./game/index.html", import.meta.url), "utf8");
const checks = [
  ["title", html.includes("Ember Vale")],
  ["8 landmarks", (html.match(/name:'/g) || []).length >= 8],
  ["world size", html.includes("w:3200,h:2200")],
  ["vehicle", html.includes("cart.riding")],
  ["map", html.includes("mapOpen")],
  ["quest route", html.includes("tasks[task]")],
  ["offline (no http refs)", !/src="http|href="http/.test(html)],
  ["autotest hook", html.includes("AUTOTEST PASS")],
];
for (const [name, ok] of checks) { assert.ok(ok, name); console.log("PASS", name); }
console.log(checks.length + " checks passed");
