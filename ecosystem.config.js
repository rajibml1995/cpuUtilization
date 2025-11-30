module.exports = {
  apps: [{
    name: 'node-cpu-monitor-app',
    script: './src/server.js',
    instances: 1,
    exec_mode: 'fork',
    max_memory_restart: '500M',
    watch: false,
    ignore_watch: ['node_modules', 'logs'],
    env: {
      NODE_ENV: 'development',
      PORT: 3000,
      CPU_THRESHOLD: 70,
      MONITOR_INTERVAL: 5000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000,
      CPU_THRESHOLD: 80,
      MONITOR_INTERVAL: 10000
    },
    log_file: './logs/app.log',
    time: true
  }]
};