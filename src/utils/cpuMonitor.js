const os = require('os');
const logger = require('./logger');
const config = require('../config');

class CPUMonitor {
  constructor() {
    this.threshold = config.cpu.threshold;
    this.interval = config.cpu.monitorInterval;
    this.startMeasure = this.getCPUUsage();
    this.monitoring = false;
    this.restartCallback = null;
  }

  getCPUUsage() {
    const cpus = os.cpus();
    let totalIdle = 0;
    let totalTick = 0;

    cpus.forEach(cpu => {
      for (const type in cpu.times) {
        totalTick += cpu.times[type];
      }
      totalIdle += cpu.times.idle;
    });

    return {
      idle: totalIdle / cpus.length,
      total: totalTick / cpus.length
    };
  }

  calculateUsage() {
    const endMeasure = this.getCPUUsage();
    
    const idleDifference = endMeasure.idle - this.startMeasure.idle;
    const totalDifference = endMeasure.total - this.startMeasure.total;
    
    // Avoid division by zero
    if (totalDifference === 0) return 0;
    
    const cpuUsage = 100 - Math.floor(100 * idleDifference / totalDifference);
    
    this.startMeasure = endMeasure;
    return Math.min(100, Math.max(0, cpuUsage)); // Clamp between 0-100
  }

  onRestartRequired(callback) {
    this.restartCallback = callback;
  }

  startMonitoring() {
    if (this.monitoring) {
      logger.warn('CPU monitoring is already running');
      return;
    }

    this.monitoring = true;
    logger.info(`Starting CPU monitoring - Threshold: ${this.threshold}%, Interval: ${this.interval}ms`);

    this.intervalId = setInterval(() => {
      try {
        const usage = this.calculateUsage();
        logger.info(`CPU Usage: ${usage}%`);

        if (usage > this.threshold) {
          logger.warn(`🚨 High CPU usage detected: ${usage}% (Threshold: ${this.threshold}%)`);
          
          if (this.restartCallback) {
            this.restartCallback(usage);
          }
        }
      } catch (error) {
        logger.error('Error in CPU monitoring:', error);
      }
    }, this.interval);
  }

  stopMonitoring() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.monitoring = false;
      logger.info('CPU monitoring stopped');
    }
  }

  updateThreshold(newThreshold) {
    if (newThreshold >= 0 && newThreshold <= 100) {
      this.threshold = newThreshold;
      logger.info(`CPU threshold updated to: ${newThreshold}%`);
    } else {
      logger.error('Invalid CPU threshold. Must be between 0-100');
    }
  }

  getStatus() {
    return {
      monitoring: this.monitoring,
      threshold: this.threshold,
      interval: this.interval
    };
  }
}

module.exports = CPUMonitor;