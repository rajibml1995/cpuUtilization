const os = require('os');

class SystemStats {
  static getCPUInfo() {
    const cpus = os.cpus();
    return {
      cores: cpus.length,
      model: cpus[0].model,
      speed: cpus[0].speed
    };
  }

  static getMemoryUsage() {
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;
    
    return {
      total: this.formatBytes(totalMem),
      used: this.formatBytes(usedMem),
      free: this.formatBytes(freeMem),
      usage: ((usedMem / totalMem) * 100).toFixed(2)
    };
  }

  static getLoadAverage() {
    const load = os.loadavg();
    return {
      '1min': load[0],
      '5min': load[1],
      '15min': load[2]
    };
  }

  static getSystemUptime() {
    return {
      system: this.formatUptime(os.uptime()),
      process: this.formatUptime(process.uptime())
    };
  }

  static formatBytes(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Bytes';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)), 10);
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }

  static formatUptime(seconds) {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const mins = Math.floor((seconds % (60 * 60)) / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${days}d ${hours}h ${mins}m ${secs}s`;
  }
}

module.exports = SystemStats;