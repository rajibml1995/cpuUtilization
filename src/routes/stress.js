const express = require('express');
const router = express.Router();
const config = require('../config');
const logger = require('../utils/logger');

// CPU intensive function
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function simulateCPUWork(duration = 5000) {
  const start = Date.now();
  let result = 0;
  
  while (Date.now() - start < duration) {
    result += Math.random() * Math.random();
  }
  
  return result;
}

router.post('/stress/cpu', (req, res) => {
  if (!config.features.allowStressTest) {
    return res.status(403).json({
      error: 'Stress testing is disabled'
    });
  }

  const { intensity = 40, duration } = req.body;
  
  logger.warn(`CPU stress test initiated - Intensity: ${intensity}, Duration: ${duration || 'N/A'}`);
  
  try {
    let result;
    
    if (duration) {
      result = simulateCPUWork(duration);
    } else {
      result = fibonacci(parseInt(intensity));
    }
    
    res.json({
      message: 'CPU stress test completed',
      intensity,
      duration: duration || 'fibonacci calculation',
      result: `Calculation completed with intensity ${intensity}`
    });
  } catch (error) {
    logger.error('Stress test error:', error);
    res.status(500).json({ error: 'Stress test failed' });
  }
});

router.get('/stress/light', (req, res) => {
  const result = fibonacci(35);
  res.json({
    message: 'Light CPU stress test completed',
    result: `Fibonacci(35) = ${result}`
  });
});

router.get('/stress/heavy', (req, res) => {
  if (!config.features.allowStressTest) {
    return res.status(403).json({ error: 'Heavy stress testing is disabled' });
  }
  
  const result = fibonacci(45);
  res.json({
    message: 'Heavy CPU stress test completed',
    result: `Fibonacci(45) = ${result}`
  });
});

module.exports = router;