// Export the encoded fee schedules (src/lib/feeSchedule.ts) as JSON, so the producer_charge loader
// (scripts/load_producer_charges.py) reads exactly the rates the site uses instead of a second copy.
//
//   node dashboard-next/scripts/export-fee-schedules.cjs > schedules.json
//
// feeSchedule.ts has no imports, so it is transpiled in memory with the project's own TypeScript and
// evaluated as a CommonJS module. Each schedule is emitted with its formats' rates converted to a
// canonical per-tonne figure (toRatePerTonne), alongside the native rate and unit.
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'feeSchedule.ts'), 'utf8');
const js = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const mod = { exports: {} };
new Function('module', 'exports', 'require', js)(mod, mod.exports, require);
const fee = mod.exports;

const builders = ['caSb54Schedule', 'ukPeprSchedule', 'jpJcpraSchedule', 'orCaaSchedule', 'coCaaSchedule'];
const out = builders.map((name) => {
  const s = fee[name]();
  return {
    id: s.id,
    jurisdiction: s.jurisdiction,
    program: s.program,
    currency: s.currency,
    rateUnit: s.rateUnit,
    effectiveFrom: s.effectiveFrom ?? null,
    effectiveTo: s.effectiveTo ?? null,
    citation: s.citation,
    sourceUrl: s.sourceUrl,
    provenance: s.provenance,
    modulation: (s.modulation?.rules ?? []).map((r) => r.label ?? r.id),
    formats: s.formats.map((f) => ({
      id: f.id,
      label: f.label,
      category: f.category,
      nativeRate: f.baseRateNative,
      ratePerTonne: fee.toRatePerTonne(f.baseRateNative, s.rateUnit),
      recyclable: f.recyclable,
    })),
  };
});
process.stdout.write(JSON.stringify(out, null, 2));
