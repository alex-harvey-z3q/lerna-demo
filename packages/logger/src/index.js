function createLogger(scope, sink = console) {
  if (!scope || typeof scope !== 'string') {
    throw new TypeError('Logger scope must be a non-empty string.');
  }

  return {
    info(message, metadata = {}) {
      sink.log(formatLogLine('info', scope, message, metadata));
    },
    error(message, metadata = {}) {
      sink.error(formatLogLine('error', scope, message, metadata));
    }
  };
}

function formatLogLine(level, scope, message, metadata = {}) {
  return JSON.stringify({
    level,
    scope,
    message,
    metadata,
    time: new Date().toISOString()
  });
}

module.exports = {
  createLogger,
  formatLogLine
};
