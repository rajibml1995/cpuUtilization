const express = require('express');
const router = express.Router();
const os = require('os');

router.get('/health', (req, res) => {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: {
      used: process.memoryUsage(),
      system: {
        total: os.totalmem(),
        free: os.freemem()
      }
    },
    cpu: {
      usage: process.cpuUsage(),
      cores: os.cpus().length
    }
  };

  res.json(healthCheck);
});

router.get('/health/readiness', (req, res) => {
  // Add any readiness checks here
  res.json({ status: 'ready', timestamp: new Date().toISOString() });
});

router.get('/health/liveness', (req, res) => {
  // Add any liveness checks here
  res.json({ status: 'alive', timestamp: new Date().toISOString() });
});

module.exports = router;