const assert = require('node:assert/strict');
const test = require('node:test');
const { createLogger, formatLogLine } = require('../src');

test('formatLogLine writes structured JSON', () => {
  const line = formatLogLine('info', 'unit-test', 'hello', { requestId: 'abc' });
  const parsed = JSON.parse(line);

  assert.equal(parsed.level, 'info');
  assert.equal(parsed.scope, 'unit-test');
  assert.equal(parsed.message, 'hello');
  assert.deepEqual(parsed.metadata, { requestId: 'abc' });
  assert.match(parsed.time, /^\d{4}-\d{2}-\d{2}T/);
});

test('createLogger validates scope', () => {
  assert.throws(() => createLogger(''), /scope/);
});
