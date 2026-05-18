const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const test = require('node:test');
const { handleRequest } = require('../src/server');

test('GET /health returns ok', async () => {
  const response = await invoke('GET', '/health');

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('POST /invoices/quote returns calculated totals', async () => {
  const response = await invoke('POST', '/invoices/quote', {
    taxRate: 0.2,
    items: [
      { quantity: 3, unitPrice: 12 }
    ]
  });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, {
    subtotal: 36,
    tax: 7.2,
    total: 43.2
  });
});

function invoke(method, url, payload) {
  const request = new EventEmitter();
  request.method = method;
  request.url = url;

  return new Promise((resolve, reject) => {
    const response = {
      statusCode: 0,
      headers: {},
      writeHead(statusCode, headers) {
        this.statusCode = statusCode;
        this.headers = headers;
      },
      end(body) {
        resolve({
          statusCode: this.statusCode,
          headers: this.headers,
          body: JSON.parse(body)
        });
      }
    };

    handleRequest(request, response).catch(reject);

    queueMicrotask(() => {
      if (payload) {
        request.emit('data', JSON.stringify(payload));
      }
      request.emit('end');
    });
  });
}
