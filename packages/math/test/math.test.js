const assert = require('node:assert/strict');
const test = require('node:test');
const { calculateInvoiceTotal, roundCurrency } = require('../src');

test('roundCurrency rounds to cents', () => {
  assert.equal(roundCurrency(10.005), 10.01);
});

test('calculateInvoiceTotal returns subtotal, tax, and total', () => {
  const result = calculateInvoiceTotal([
    { quantity: 2, unitPrice: 10 },
    { quantity: 1, unitPrice: 4.5 }
  ]);

  assert.deepEqual(result, {
    subtotal: 24.5,
    tax: 2.45,
    total: 26.95
  });
});
