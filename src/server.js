const app = require('./app');
const CPUMonitor = require('./utils/cpuMonitor');
const logger = require('./utils/logger');
const config = require('./config');

// Initialize CPU Monitor
const cpuMonitor = new CPUMonitor();

// Set up restart handler
cpuMonitor.onRestartRequired((usage) => {
  logger.error(`CPU usage ${usage}% exceeds threshold ${cpuMonitor.threshold}%. Initiating restart...`);
  
  // Graceful shutdown
  server.close(() => {
    logger.info('Server closed gracefully');
    process.exit(1); // Exit with error code to trigger restart (PM2 will handle this)
  });
  
  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.warn('Forcing server shutdown...');
    process.exit(1);
  }, 10000);
});

const server = app.listen(config.port, () => {
  logger.info(`🚀 Server running on port ${config.port}`);
  logger.info(`📊 Environment: ${config.env}`);
  logger.info(`🔧 CPU Monitor: Threshold ${config.cpu.threshold}%, Interval ${config.cpu.monitorInterval}ms`);
  
  // Start CPU monitoring
  cpuMonitor.startMonitoring();
});

// Graceful shutdown
process.on('SIGINT', () => {
  logger.info('Received SIGINT. Shutting down gracefully...');
  cpuMonitor.stopMonitoring();
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  logger.info('Received SIGTERM. Shutting down gracefully...');
  cpuMonitor.stopMonitoring();
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

module.exports = server;