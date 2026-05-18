const { createLogger } = require('@demo/logger');

const logger = createLogger('math');

function calculateInvoiceTotal(items, taxRate = 0.1) {
  if (!Array.isArray(items)) {
    throw new TypeError('Invoice items must be an array.');
  }

  const subtotal = items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
  const tax = roundCurrency(subtotal * taxRate);
  const total = roundCurrency(subtotal + tax);

  logger.info('Calculated invoice total', { subtotal, tax, total });

  return {
    subtotal: roundCurrency(subtotal),
    tax,
    total
  };
}

function roundCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

module.exports = {
  calculateInvoiceTotal,
  roundCurrency
};
