const http = require('node:http');
const { createLogger } = require('@demo/logger');
const { calculateInvoiceTotal } = require('@demo/math');

const logger = createLogger('api');

function createServer() {
  return http.createServer(handleRequest);
}

async function handleRequest(request, response) {
  if (request.method === 'GET' && request.url === '/health') {
    return sendJson(response, 200, { status: 'ok' });
  }

  if (request.method === 'POST' && request.url === '/invoices/quote') {
    try {
      const payload = await readJson(request);
      const quote = calculateInvoiceTotal(payload.items, payload.taxRate);
      logger.info('Created invoice quote', { total: quote.total });
      return sendJson(response, 200, quote);
    } catch (error) {
      logger.error('Failed to create invoice quote', { error: error.message });
      return sendJson(response, 400, { error: error.message });
    }
  }

  return sendJson(response, 404, { error: 'Not found' });
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
    });

    request.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch (error) {
        reject(new Error('Request body must be valid JSON.'));
      }
    });

    request.on('error', reject);
  });
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'content-type': 'application/json'
  });
  response.end(JSON.stringify(payload));
}

if (require.main === module) {
  const port = Number.parseInt(process.env.PORT || '3000', 10);
  createServer().listen(port, () => {
    logger.info(`API listening on port ${port}`);
  });
}

module.exports = {
  createServer,
  handleRequest
};
