import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = fileURLToPath(new URL('.', import.meta.url));
const line = 'According to my predictive model, there is a 94.7% chance you will settle for me once your other options time out.';
const characterCount = [...line].length;
if (characterCount < 1 || characterCount > 140 || /[\r\n\u0085\u2028\u2029]/u.test(line)) {
  throw new Error('Entry must be a single line of 1 to 140 characters');
}

const outputDirectory = resolve(scriptDirectory, process.env.MAKEFUN_OUTPUT_DIR || '/output');
const outputFile = resolve(outputDirectory, 'entry.txt');
const expected = Buffer.from(`${line}\n`, 'utf8');
if (expected.toString('utf8') !== `${line}\n`) {
  throw new Error('Entry cannot be represented as UTF-8 without changes');
}
await mkdir(outputDirectory, { recursive: true });
await writeFile(outputFile, expected);
if (!(await readFile(outputFile)).equals(expected)) {
  throw new Error('Entry file does not match expected bytes');
}
