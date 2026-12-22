// Longest palindromic substring length per input line (Node 22, stdlib only).
// Reads the single file in /input, writes one integer per line to the
// matching file in /output. Manacher's algorithm over the raw bytes:
// O(n) per line, exact byte comparison (case, spaces, punctuation count).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inDir).find((f) => f.endsWith(".in")) || readdirSync(inDir)[0];
const data = readFileSync(join(inDir, name));

// Radius buffers, grown to the longest line seen and reused across lines.
let cap = 8192;
let d1 = new Int32Array(cap); // odd palindromes: d1[i] = radius count
let d2 = new Int32Array(cap); // even palindromes: d2[i] = radius

// Longest palindromic substring length in data[start..end).
function longest(start, end) {
  const n = end - start;
  if (n < 2) return n;
  if (n > cap) {
    cap = n;
    d1 = new Int32Array(cap);
    d2 = new Int32Array(cap);
  }
  let best = 1;
  // Odd lengths: palindrome data[i-k+1 .. i+k-1], length 2k-1.
  let l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && data[start + i - k] === data[start + i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
  }
  if (best === n) return n;
  // Even lengths: palindrome data[i-k .. i+k-1], length 2k.
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && data[start + i - k - 1] === data[start + i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
  }
  return best;
}

const out = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) { // LF ends a line; empty line answers 0
    out.push(longest(start, i));
    start = i + 1;
  }
}
// Nothing after the final LF is a line; a missing final LF still ends one.
if (start < data.length) out.push(longest(start, data.length));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), out.length ? out.join("\n") + "\n" : "");
