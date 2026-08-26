/**
 * User Behavior Learning Engine
 * Tracks user engagement patterns and optimizes payment flow
 */

class UserBehaviorLearner {
  constructor() {
    this.userSessions = new Map();
    this.patterns = {
      conversionRate: 0,
      avgTransactionValue: 0,
      repeatUserRate: 0,
      churnRate: 0
    };
  }

  /**
   * Track user session
   */
  trackSession(userId, sessionData) {
    if (!this.userSessions.has(userId)) {
      this.userSessions.set(userId, []);
    }

    this.userSessions.get(userId).push({
      timestamp: Date.now(),
      ...sessionData
    });
  }

  /**
   * Calculate conversion rate
   */
  calculateConversionRate() {
    let totalSessions = 0;
    let convertedSessions = 0;

    for (const sessions of this.userSessions.values()) {
      for (const session of sessions) {
        totalSessions++;
        if (session.completed) convertedSessions++;
      }
    }

    return totalSessions > 0 ? convertedSessions / totalSessions : 0;
  }

  /**
   * Calculate average transaction value
   */
  calculateAvgTransactionValue(transactions) {
    if (transactions.length === 0) return 0;
    const sum = transactions.reduce((acc, t) => acc + t.amount, 0);
    return sum / transactions.length;
  }

  /**
   * Identify user retention patterns
   */
  analyzeRetention(userIds) {
    let repeatingUsers = 0;

    for (const userId of userIds) {
      const sessions = this.userSessions.get(userId) || [];
      if (sessions.length > 1) {
        repeatingUsers++;
      }
    }

    return userIds.length > 0 ? repeatingUsers / userIds.length : 0;
  }

  /**
   * Get optimization recommendations
   */
  getRecommendations() {
    const conversionRate = this.calculateConversionRate();

    return {
      optimizeCheckout: conversionRate < 0.3,
      addIncentives: conversionRate < 0.2,
      improveUX: this.patterns.churnRate > 0.4,
      promoteHighValue: this.patterns.avgTransactionValue > 100
    };
  }
}

module.exports = UserBehaviorLearner;
