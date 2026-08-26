/**
 * Ad Network Optimizer
 * Real-time learning algorithm that tracks CPM, impressions, and clicks
 * across ad networks and automatically routes to highest-paying network
 */

class AdNetworkOptimizer {
  constructor() {
    this.networks = {
      admob: { cpm: 0, impressions: 0, revenue: 0 },
      ironsource: { cpm: 0, impressions: 0, revenue: 0 },
      pangle: { cpm: 0, impressions: 0, revenue: 0 },
      applovin: { cpm: 0, impressions: 0, revenue: 0 }
    };
    this.history = [];
    this.updateInterval = 3600000; // 1 hour
  }

  /**
   * Record impression data from ad network
   */
  recordImpression(networkName, cpm, impressionCount, revenue) {
    if (!this.networks[networkName]) return;

    this.networks[networkName].cpm = cpm;
    this.networks[networkName].impressions += impressionCount;
    this.networks[networkName].revenue += revenue;

    this.history.push({
      network: networkName,
      timestamp: Date.now(),
      cpm,
      impressions: impressionCount,
      revenue
    });
  }

  /**
   * Get highest-paying network based on recent CPM
   */
  getOptimalNetwork() {
    let bestNetwork = null;
    let highestCPM = 0;

    for (const [name, data] of Object.entries(this.networks)) {
      if (data.cpm > highestCPM) {
        highestCPM = data.cpm;
        bestNetwork = name;
      }
    }

    return bestNetwork || 'admob'; // Fallback to AdMob
  }

  /**
   * Calculate performance metrics
   */
  getMetrics() {
    const metrics = {};
    for (const [name, data] of Object.entries(this.networks)) {
      metrics[name] = {
        ...data,
        efficiency: data.revenue / Math.max(data.impressions, 1)
      };
    }
    return metrics;
  }

  /**
   * Get revenue forecast based on historical data
   */
  getRevenueForecast(days = 7) {
    const recentHistory = this.history.filter(
      h => Date.now() - h.timestamp < days * 24 * 60 * 60 * 1000
    );

    const totalRevenue = recentHistory.reduce((sum, h) => sum + h.revenue, 0);
    const avgDaily = totalRevenue / Math.max(days, 1);

    return {
      dailyAverage: avgDaily,
      projectedMonthly: avgDaily * 30,
      dataPoints: recentHistory.length
    };
  }
}

module.exports = AdNetworkOptimizer;
