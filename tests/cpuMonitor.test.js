const CPUMonitor = require('../src/utils/cpuMonitor');

describe('CPUMonitor', () => {
  let cpuMonitor;

  beforeEach(() => {
    cpuMonitor = new CPUMonitor();
  });

  afterEach(() => {
    cpuMonitor.stopMonitoring();
  });

  test('should initialize with default threshold', () => {
    expect(cpuMonitor.threshold).toBe(70);
  });

  test('should update threshold correctly', () => {
    cpuMonitor.updateThreshold(80);
    expect(cpuMonitor.threshold).toBe(80);
  });

  test('should not update threshold with invalid values', () => {
    cpuMonitor.updateThreshold(150);
    expect(cpuMonitor.threshold).toBe(70); // Should remain default
  });

  test('should start and stop monitoring', () => {
    cpuMonitor.startMonitoring();
    expect(cpuMonitor.monitoring).toBe(true);
    
    cpuMonitor.stopMonitoring();
    expect(cpuMonitor.monitoring).toBe(false);
  });
});