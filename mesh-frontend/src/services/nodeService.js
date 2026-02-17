import BaseService from './baseService';

class NodeService extends BaseService {
    constructor() {
        super('nodes');
    }

    // Get node statistics
    async getStats() {
        return this.customGet('/stats');
    }

    // Get nodes by status
    async getByStatus(status) {
        return this.getAll({ status });
    }

    // Update node location
    async updateLocation(id, lat, lng) {
        return this.update(id, { location: { lat, lng } });
    }

    // Trigger node maintenance
    async triggerMaintenance(id) {
        return this.customPost(`/${id}/maintenance`);
    }
}

export default new NodeService();