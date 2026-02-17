import BaseService from './baseService';

class DashboardService extends BaseService {
    constructor() {
        super('dashboard');
    }

    // Get dashboard statistics
    async getStats() {
        return this.customGet('/stats');
    }

    // Get network overview
    async getNetworkOverview() {
        return this.customGet('/network');
    }

    // Get recent activity
    async getRecentActivity(limit = 10) {
        return this.customGet('/activity', { limit });
    }
}

export default new DashboardService();