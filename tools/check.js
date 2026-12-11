/**
 * check: guards against the two ways ServiceNow silently breaks UI Scripts.
 *   1. A dollar sign followed by a brace is expanded by the .jsdbx processor.
 *   2. A literal script tag inside a UI Script is escaped when the record is saved.
 * Also syntax-checks every script. Usage: node tools/check.js
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const uiScripts = ['src/client/iau_command_palette.js', 'src/client/iau_docs_content.js', 'src/global/iau_loader.js'];
const serverScripts = ['src/server/IAUService.js', 'src/global/iau_update_sets.js', ...fs.readdirSync(path.join(root, 'src/server/rest')).map((f) => 'src/server/rest/' + f)];
let failed = false;

for (const file of [...uiScripts, ...serverScripts]) {
    try {
        execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
    } catch (error) {
        failed = true;
        console.error('Syntax error in ' + file + '\n' + error.stderr);
    }
}
for (const file of uiScripts) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    if (text.includes('$' + '{')) { failed = true; console.error(file + ': contains a dollar-brace sequence. Run npm run build:convert.'); }
    if (/<script/i.test(text)) { failed = true; console.error(file + ': contains a literal script tag.'); }
}
console.log(failed ? 'Check failed.' : 'All checks passed.');
process.exit(failed ? 1 : 0);
