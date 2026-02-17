import BaseService from './baseService';

class RescuerService extends BaseService {
    constructor() {
        super('rescuers');
    }

    // Get available rescuers
    async getAvailable() {
        return this.customGet('/available');
    }

    // Update rescuer location
    async updateLocation(id, lat, lng) {
        return this.customPost(`/${id}/location`, { lat, lng });
    }

    // Get rescuers by status
    async getByStatus(status) {
        return this.getAll({ status });
    }
}

export default new RescuerService();