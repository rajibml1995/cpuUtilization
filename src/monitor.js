const pm2 = require('pm2');
const CPUMonitor = require('./utils/cpuMonitor');
const logger = require('./utils/logger');
const config = require('./config');

class StandaloneMonitor {
  constructor() {
    this.cpuMonitor = new CPUMonitor();
    this.appName = 'node-cpu-monitor-app';
  }

  connectToPM2() {
    return new Promise((resolve, reject) => {
      pm2.connect((err) => {
        if (err) {
          reject(err);
        } else {
          logger.info('Connected to PM2');
          resolve();
        }
      });
    });
  }

  restartApp() {
    return new Promise((resolve, reject) => {
      pm2.restart(this.appName, (err) => {
        if (err) {
          reject(err);
        } else {
          logger.info('✅ Application restarted successfully via PM2');
          resolve();
        }
      });
    });
  }

  async start() {
    try {
      await this.connectToPM2();
      
      this.cpuMonitor.onRestartRequired(async (usage) => {
        logger.warn(`🚨 High CPU usage detected: ${usage}%. Restarting application...`);
        
        try {
          await this.restartApp();
        } catch (error) {
          logger.error('Failed to restart application:', error);
        }
      });

      this.cpuMonitor.startMonitoring();
      logger.info('Standalone CPU monitor started');
      
    } catch (error) {
      logger.error('Failed to start standalone monitor:', error);
      process.exit(1);
    }
  }
}

// Start if run directly
if (require.main === module) {
  const monitor = new StandaloneMonitor();
  monitor.start();
}

module.exports = StandaloneMonitor;