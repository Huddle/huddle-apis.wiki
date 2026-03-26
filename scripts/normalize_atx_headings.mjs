#!/usr/bin/env node
/**
 * Strip symmetric ATX heading closers: `#### Response ####` -> `#### Response`.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const SYMMETRIC_ATX = /^(#{1,6})\s+(.+?)\s+\1\s*$/;

/** Split on \n only; each segment keeps trailing \n when present (CRLF-safe). */
function splitLinesKeepEndings(s) {
  const out = [];
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\n") {
      out.push(s.slice(start, i + 1));
      start = i + 1;
    }
  }
  if (start < s.length) out.push(s.slice(start));
  return out;
}

function transformLine(line) {
  if (line.endsWith("\n")) {
    const body = line.slice(0, -1);
    const m = SYMMETRIC_ATX.exec(body);
    if (m) return `${m[1]} ${m[2].trim()}\n`;
    return line;
  }
  const m = SYMMETRIC_ATX.exec(line);
  if (m) return `${m[1]} ${m[2].trim()}`;
  return line;
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = splitLinesKeepEndings(content);
  const newContent = lines.map(transformLine).join("");
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, "utf8");
    return true;
  }
  return false;
}

const entries = fs.readdirSync(root, { withFileTypes: true });
let changed = 0;
for (const e of entries) {
  if (!e.isFile() || !e.name.endsWith(".md")) continue;
  const fp = path.join(root, e.name);
  if (processFile(fp)) {
    console.log(e.name);
    changed++;
  }
}
console.error(`Updated ${changed} file(s).`);
