/**
 * build-docs: builds the documentation from docs/ sources.
 *
 * Outputs
 *   docs/index.html                   standalone page (also used for the published artifact)
 *   src/client/iau_docs_content.js    UI Script x_2272235_iau.iau_docs_content, loaded by the UI Page
 *
 * The command list comes straight from src/client/iau_command_palette.js and the test list from
 * atf/tests.js, so the docs never drift from the code.
 *
 * Usage:  node tools/build-docs.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { detemplate } = require('./detemplate');
const { tests } = require('../atf/tests');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function extractCommands() {
    const src = read('src/client/iau_command_palette.js');
    const start = src.indexOf('const APP_SCOPE');
    const endMarker = "].map((command) => ({ ...command, source: 'built-in' })));";
    const end = src.indexOf(endMarker) + endMarker.length;
    if (start < 0 || end < endMarker.length) throw new Error('Could not find the built-in commands in the UI Script.');
    const code = src.slice(start, end).replace(/\/\*\* @type \{ReadonlyArray<CommandDefinition>\} \*\/\s*const BUILT_IN_COMMANDS/, 'globalThis.__commands');
    const sandbox = {};
    vm.runInNewContext(code, sandbox);
    const keys = [['table', 'tb'], ['query', 'q'], ['url', 'u'], ['hint', 'h'], ['action', 'a'], ['confirm', 'cf'], ['role', 'r'], ['minArgs', 'm']];
    return sandbox.__commands.map((command) => {
        const out = { c: command.cmd, t: command.title, g: command.category };
        for (const [key, short] of keys) if (command[key] !== undefined && command[key] !== '') out[short] = command[key];
        if (command.isNew) out.n = 1;
        return out;
    });
}

const commands = extractCommands();
const script = detemplate(read('docs/docs.template.js')
    .replace('__COMMANDS__', JSON.stringify(commands))
    .replace('__LOADER__', JSON.stringify(read('src/global/iau_loader.js')))
    .replace('__HELPER__', JSON.stringify(read('src/global/iau_update_sets.js')))
    .replace('__ATF__', JSON.stringify(tests.map(({ name, type, checks }) => ({ name, type, checks })))));

const html = [
    '<title>Instance Administrator Utilities</title>',
    '<meta name="claude:search" content="Documentation for Instance Administrator Utilities, a ServiceNow app for administrators and developers: technical names on forms and lists, a keyboard command palette with a live demo, admin tools, installation, settings and the full command reference. A developer-docs layout with a section sidebar and searchable tables.">',
    '<meta name="claude:viewport-fit-sides" content="cover">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&display=swap">',
    '<style>', read('docs/styles.css'), '</style>',
    read('docs/body.template.html'),
    '<script>', script, '</script>'
].join('\n');

if (html.includes('$' + '{')) throw new Error('The docs contain a dollar-brace sequence; ServiceNow would expand it.');
fs.writeFileSync(path.join(root, 'docs/index.html'), html);

// The UI Page (x_2272235_iau_docs.do) includes this script and a #iau-docs-root element.
// The docs render in a same-origin iframe so the classic page styles cannot touch them;
// the iframe borrows the session token and user from the page.
// Theme: by default the docs take the instance's Next Experience / Polaris colors (CSS variables
// with "r,g,b" values) and its light or dark mode, read from the page around the frame. The
// user's "Colors" choice can instead follow the system, or force light or dark. Checked when the
// frame starts, on every change of the cached choice and every 2 seconds.
const themeSync = [
    '(function syncInstanceTheme() {',
    '  var NAMES = ["--now-color_background--primary", "--now-color_background--secondary", "--now-color_background--tertiary", "--now-color_text--primary", "--now-color_text--secondary", "--now-color_text--tertiary", "--now-color_border--primary", "--now-color_border--secondary", "--now-color--primary-1", "--now-color_alert--critical-2", "--now-color_alert--warning-1", "--now-color_alert--positive-2"];',
    '  var last = "";',
    // The user's color choice, cached by the palette with the switches: instance (default), system, light or dark.
    '  function choice() {',
    '    try {',
    '      var cached = JSON.parse(localStorage.getItem(window.IAU_SCOPE + ".preferences." + window.IAU_USER_ID) || "null");',
    '      var value = cached && cached.theme;',
    '      return value === "system" || value === "light" || value === "dark" ? value : "instance";',
    '    } catch (e) { return "instance"; }',
    '  }',
    '  function sync() {',
    '    try {',
    '      var root = document.documentElement;',
    '      var wanted = choice();',
    '      var cs = parent.getComputedStyle(parent.document.documentElement);',
    '      var bg = cs.getPropertyValue("--now-color_background--primary").trim();',
    '      var values = NAMES.map(function(n) { return cs.getPropertyValue(n).trim(); });',
    '      var key = wanted + "|" + values.join("|");',
    '      if (key === last) return;',
    '      last = key;',
    '      root.setAttribute("data-theme-choice", wanted);',
    '      if (wanted === "instance" && bg) {',
    '        NAMES.forEach(function(n, i) { if (values[i]) root.style.setProperty(n, values[i]); });',
    '        var rgb = bg.split(",").map(Number);',
    '        var lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;',
    '        root.setAttribute("data-theme", lum < 0.5 ? "dark" : "light");',
    '        root.setAttribute("data-theme-source", "instance");',
    '      } else {',
    '        root.removeAttribute("data-theme-source");',
    '        if (wanted === "light" || wanted === "dark") root.setAttribute("data-theme", wanted);',
    '        else root.removeAttribute("data-theme");',
    '      }',
    '    } catch (e) { /* not in the instance: keep the system colors */ }',
    '  }',
    '  sync();',
    '  window.addEventListener("storage", function() { sync(); });',
    '  setInterval(function() { if (!document.hidden) sync(); }, 2000);',
    '})();'
].join('');
const instanceBootstrap = '<!doctype html><meta charset="utf-8"><script>window.IAU_DOCS_CONTEXT = "instance"; window.g_ck = parent.g_ck; window.IAU_USER_ID = parent.g_user ? parent.g_user.userID : ""; window.IAU_SCOPE = (parent.location.pathname.match(/^\\/(x_[a-z0-9_]+?)_docs\\.do$/) || [])[1] || "x_2272235_iau";' + themeSync + '</script>';
const uiScript = [
    '/**',
    ' * iau_docs_content (UI Script, scope x_2272235_iau, not global)',
    ' * GENERATED by tools/build-docs.js from docs/. Do not edit by hand.',
    ' * Loaded by the UI Page x_2272235_iau_docs, which provides <div id="iau-docs-root">.',
    ' */',
    '(function showInstanceAdminUtilitiesDocs() {',
    "    'use strict';",
    // Every "<" is written as \u003c: ServiceNow escapes literal script tags when a UI Script is saved.
    '    var html = ' + JSON.stringify(instanceBootstrap + html).replace(/</g, '\\u003c') + ';',
    '    function mount() {',
    "        var root = document.getElementById('iau-docs-root');",
    '        if (!root || root.firstChild) return;',
    '        // The UI Page body gets platform padding (body[data-formName="ui_page_render"]); the docs fill the page edge to edge.',
    "        var style = document.createElement('style');",
    "        style.textContent = 'html,body,body[data-formName=\"ui_page_render\"]{margin:0!important;padding:0!important;overflow:hidden!important;}#iau-docs-root{margin:0;padding:0;}';",
    '        document.head.appendChild(style);',
    "        var frame = document.createElement('iframe');",
    "        frame.title = 'Instance Administrator Utilities documentation';",
    "        frame.style.cssText = 'display:block;width:100%;height:100vh;border:0;';",
    '        frame.srcdoc = html;',
    '        root.appendChild(frame);',
    '        // Keep deep links (x_2272235_iau_docs.do#setup) working.',
    "        frame.addEventListener('load', function() {",
    "            var id = decodeURIComponent(window.location.hash.slice(1));",
    "            if (id && frame.contentWindow.iauScrollTo) frame.contentWindow.iauScrollTo(id);",
    "        });",
    '    }',
    "    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);",
    '    else mount();',
    '})();',
    ''
].join('\n');
if (/<script/i.test(uiScript)) throw new Error('The docs UI Script contains a literal script tag.');
fs.writeFileSync(path.join(root, 'src/client/iau_docs_content.js'), uiScript);
console.log('Built docs: ' + commands.length + ' commands, ' + tests.length + ' ATF tests, ' + html.length + ' characters.');
