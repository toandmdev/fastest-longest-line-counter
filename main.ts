// Fastest Longest-Line Counter entry.
// Reads /input/<id>.in, writes "<longest line length in bytes> <how many lines have it>"
// to /output/<id>.out. Lines end at LF; a final LF starts no new line; empty input gives 0 0.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const files = readdirSync(inDir);
const name = files.find((f) => f.endsWith('.in')) || files[0];
const id = name.endsWith('.in') ? name.slice(0, -3) : name;

// A line starting at s can reach the current max only if b[s..s+max-1] holds no LF.
// So scan that window from its end: the last LF found there proves every line
// before it is shorter than max, and we jump past it without finding their LFs.
// known: b[s..known-1] is already known to hold no LF, so no byte is read twice.
function scan(b) {
  const n = b.length;
  let max = 0, cnt = 0, s = 0, known = 0;
  for (;;) {
    const e = s + max - 1;
    if (e >= n) break; // what is left is shorter than max
    let j;
    if (max > 64) {
      // long lines: Buffer.indexOf (memchr) forward beats a window scan
      j = b.indexOf(10, known);
      if (j !== -1 && j <= e) { s = j + 1; known = s; continue; }
    } else {
      let p = e;
      while (p >= known && b[p] !== 10) p--;
      if (p >= known) { known = e + 1; s = p + 1; continue; }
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
    s = j + 1; known = s;
  }
  return max + ' ' + cnt + '\n';
}

writeFileSync(outDir + '/' + id + '.out', scan(readFileSync(inDir + '/' + name)));
