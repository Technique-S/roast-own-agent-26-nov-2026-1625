import { mkdirSync, writeFileSync } from 'node:fs';
import { roast, roastLength } from './roast.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 line of 1 to 200 characters, so fail loudly
// rather than write a line the scorer would mark invalid (Valid = 0).
if (typeof roast !== 'string' || roast.trim().length === 0) {
  throw new Error('the roast is empty');
}
const n = roastLength();
if (n < 1 || n > 200) {
  throw new Error(`the roast is ${n} characters, outside the 1-200 gate`);
}
// Allow ordinary punctuation and apostrophes; reject newlines and control chars.
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(roast)) {
  throw new Error('the roast must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, roast, 'utf8');
