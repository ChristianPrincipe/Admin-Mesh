import BaseService from './baseService';

class EmergencyService extends BaseService {
    constructor() {
        super('emergencies');
    }

    // Get active emergencies
    async getActive() {
        return this.customGet('/active');
    }

    // Assign rescuer to emergency
    async assignRescuer(emergencyId, rescuerId) {
        return this.customPost(`/${emergencyId}/assign`, { rescuer_id: rescuerId });
    }

    // Resolve emergency
    async resolve(emergencyId) {
        return this.customPost(`/${emergencyId}/resolve`);
    }

    // Get emergencies by status
    async getByStatus(status) {
        return this.getAll({ status });
    }
}

export default new EmergencyService();