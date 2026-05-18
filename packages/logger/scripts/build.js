const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.join(__dirname, '..');
const dist = path.join(projectRoot, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(projectRoot, 'src'), path.join(dist, 'src'), { recursive: true });

console.log('Built @demo/logger');
