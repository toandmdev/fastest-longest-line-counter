// Fastest Longest-Line Counter entry.
// Reads /input/<id>.in, writes "<longest line length in bytes> <how many lines have it>"
// to /output/<id>.out. Lines end at LF; a final LF starts no new line; empty input gives 0 0.
//
// Loaded as CommonJS on purpose (require, no import/export): an ES module makes Node start
// its ESM loader and first try the file as CommonJS, which costs more CPU than the whole scan
// on the small cases. Measured locally: about a third less overhead over a do-nothing entry.
// Node 22.18+ (the grader runs 22.23) strips the types of main.ts and, with no import/export
// and no package.json type field, runs it as CommonJS, so require is defined.
const fs = require('node:fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const names = fs.readdirSync(inDir);
let file = names[0];
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith('.in')) { file = names[i]; break; }
}
const id = file.endsWith('.in') ? file.slice(0, -3) : file;

// A line starting at s can reach the current max only if b[s..s+max-1] holds no LF.
// So scan that window from its end: the last LF found there proves every line
// before it is shorter than max, and we jump past it without finding their LFs.
// clean: b[s..clean-1] is already known to hold no LF, so no byte is read twice.
function longest(b) {
  const n = b.length;
  let max = 0, cnt = 0, s = 0, clean = 0;
  for (;;) {
    const e = s + max - 1;
    if (e >= n) break; // what is left is shorter than max
    let j;
    if (max > 64) {
      // long lines: Buffer.indexOf (memchr) forward beats a window scan
      j = b.indexOf(10, clean);
      if (j !== -1 && j <= e) { s = j + 1; clean = s; continue; }
    } else {
      let p = e;
      while (p >= clean && b[p] !== 10) p--;
      if (p >= clean) { clean = e + 1; s = p + 1; continue; }
      // no LF in the window: this line is at least max long, find where it ends
      j = s + max;
      const lim = n - j > 64 ? j + 64 : n;
      while (j < lim && b[j] !== 10) j++;
      if (j === lim) j = lim === n ? -1 : b.indexOf(10, lim);
    }
    if (j === -1) { // last line, no LF after it
      if (s < n) { const L = n - s; if (L > max) { max = L; cnt = 1; } else if (L === max) cnt++; }
      break;
    }
    const L = j - s;
    if (L > max) { max = L; cnt = 1; } else cnt++;
    s = j + 1; clean = s;
  }
  return max + ' ' + cnt + '\n';
}

fs.writeFileSync(outDir + '/' + id + '.out', longest(fs.readFileSync(inDir + '/' + file)));
