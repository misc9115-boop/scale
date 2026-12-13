import { validateDataset } from './validate.ts';

/** npm run validate:data — lists every error and warning in data/objects (D-072). */
const { objects, errors, warnings } = validateDataset('data/objects');
for (const w of warnings) console.log(`warning  ${w.file}: ${w.message}`);
for (const e of errors) console.log(`ERROR    ${e.file}: ${e.message}`);
console.log(`\n${objects.length} objects, ${errors.length} errors, ${warnings.length} warnings`);
process.exitCode = errors.length > 0 ? 1 : 0;
