const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'server.js'), 'utf8');

if (!src.includes('createServer')) {
  throw new Error('Expected createServer export.');
}

console.log('Linted @demo/api');
