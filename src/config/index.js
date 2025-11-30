require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  cpu: {
    threshold: parseInt(process.env.CPU_THRESHOLD, 10) || 70,
    monitorInterval: parseInt(process.env.MONITOR_INTERVAL, 10) || 5000
  },
  app: {
    name: 'Node CPU Monitor',
    version: '1.0.0'
  },
  features: {
    allowStressTest: process.env.ALLOW_STRESS_TEST === 'true'
  }
};