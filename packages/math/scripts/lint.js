const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.js'), 'utf8');

if (!src.includes('calculateInvoiceTotal')) {
  throw new Error('Expected calculateInvoiceTotal export.');
}

console.log('Linted @demo/math');
