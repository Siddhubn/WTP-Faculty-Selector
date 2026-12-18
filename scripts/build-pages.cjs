// Build the public demo without reading or copying the source workbook.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = process.argv[2];
if (!output) {
    throw new Error('Usage: node scripts/build-pages.cjs <new-output-directory>');
}
const out = path.resolve(output);
fs.mkdirSync(out); // Reject existing destinations to avoid staging stale files.

for (const name of ['script.js', 'style.css', 'xlsx.full.min.js']) {
    fs.copyFileSync(path.join(root, name), path.join(out, name), fs.constants.COPYFILE_EXCL);
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const heading = '<h1>Faculty Selector</h1>';
if (!html.includes(heading)) {
    throw new Error('Update the public-demo note to match the app heading.');
}
fs.writeFileSync(path.join(out, 'index.html'), html.replace(
    heading, heading + '\n        <p>Public demo · Uses fictional entries only.</p>'
));

const XLSX = require('../xlsx.full.min.js');
const workbook = XLSX.utils.book_new();
const roster = [['Demo Faculty A'], ['Demo Faculty B'], ['Demo Faculty C'], ['Demo Faculty D']];
XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(roster), 'Sample roster');
// Keep the app's expected filename while generating a wholly separate demo file.
fs.writeFileSync(path.join(out, 'AIT_details.xlsx'), XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' }));
