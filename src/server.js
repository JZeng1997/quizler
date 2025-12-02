/*
  Quizler Backend API Service - Server Entry Point
*/

const http = require('http');
const app = require('./app');
const config = require('./config');

const PORT = config.port;

const server = http.createServer(app);

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Quizler API running on http://localhost:${PORT} (env: ${config.env})`);
});

// Handle graceful shutdown
function shutdown(signal) {
  // eslint-disable-next-line no-console
  console.log(`\n${signal} received. Closing server...`);
  server.close(() => {
    // eslint-disable-next-line no-console
    console.log('Server closed. Bye!');
    process.exit(0);
  });

  // Force exit if not closed in time
  setTimeout(() => {
    // eslint-disable-next-line no-console
    console.error('Forcing shutdown...');
    process.exit(1);
  }, 10000).unref();
}

['SIGINT', 'SIGTERM'].forEach(sig => process.on(sig, () => shutdown(sig)));
