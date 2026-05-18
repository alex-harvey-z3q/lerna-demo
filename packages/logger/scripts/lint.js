const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.js'), 'utf8');

if (src.includes('console.log(') && !src.includes('sink.log(')) {
  throw new Error('Use the injected sink instead of direct console logging.');
}

console.log('Linted @demo/logger');
