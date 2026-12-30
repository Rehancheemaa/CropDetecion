#!/usr/bin/env node

// The deployed proxy runs as a separate Expo project. Keep its model catalog in lockstep
// with the app's single source of truth by exporting only the fields the vision prompt uses.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'src', 'data', 'crops.ts');
const targetPath = path.join(root, 'services', 'predict-api', 'catalog.json');
const source = fs.readFileSync(sourcePath, 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;

const moduleShim = { exports: {} };
const fakeRequire = (id) =>
  id === '../theme' ? { colors: new Proxy({}, { get: () => '#000000' }) } : {};
new Function('require', 'module', 'exports', compiled)(fakeRequire, moduleShim, moduleShim.exports);

const catalog = moduleShim.exports.ALL_GUIDES.map((guide) => ({
  modelLabel: guide.modelLabel,
  name: guide.name,
  category: guide.category,
  symptoms: guide.symptoms,
}));

if (catalog.length < 1 || catalog.length !== new Set(catalog.map((guide) => guide.modelLabel)).size) {
  throw new Error('The crop catalog is empty or contains duplicate model labels.');
}

fs.mkdirSync(path.dirname(targetPath), { recursive: true });
fs.writeFileSync(targetPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Wrote ${catalog.length} guides to ${path.relative(root, targetPath)}`);
