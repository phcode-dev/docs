import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
export const temp=process.env.RUNNER_TEMP;
export const out=path.join(temp,'check-scan');
fs.mkdirSync(out,{recursive:true});
const pdf=fs.readFileSync('scripts/scan-capture/workshop-scan-practice.pdf');
assert.equal(createHash('sha256').update(pdf).digest('hex'),'7a1d9e99aaaef81b3aa8c5c5ef8bc9d9d3b2f969560b5d317e52851784ff4cb1');
// The right edge of March is x=523.75 pt and the first digit of 2027 starts at x=527.92 pt.
// Limit the sample to 526 pt, retaining all object offsets in its PDF xref.
const first=Buffer.from(pdf.toString('latin1').replace('/MediaBox [ 0 0 595.2756 ', '/MediaBox [ 0 0 526.0000 '),'latin1');
assert.equal(first.length,pdf.length);assert(!first.equals(pdf));
export const samples=[['First scan.pdf',first],['Rescan.pdf',pdf]];
for(const [name,data] of samples)fs.writeFileSync(path.join(out,name),data);
