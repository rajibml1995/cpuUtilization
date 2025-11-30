const express = require('express');
const router = express.Router();
const SystemStats = require('../utils/systemStats');
const config = require('../config');

router.get('/', (req, res) => {
  res.json({
    message: 'Node.js CPU Monitor API',
    version: config.app.version,
    environment: config.env,
    endpoints: {
      health: '/health',
      stats: '/stats',
      stress: '/stress'
    }
  });
});

router.get('/stats', (req, res) => {
  const stats = {
    cpu: SystemStats.getCPUInfo(),
    memory: SystemStats.getMemoryUsage(),
    load: SystemStats.getLoadAverage(),
    uptime: SystemStats.getSystemUptime(),
    node: {
      version: process.version,
      platform: process.platform,
      arch: process.arch
    }
  };
  
  res.json(stats);
});

module.exports = router;