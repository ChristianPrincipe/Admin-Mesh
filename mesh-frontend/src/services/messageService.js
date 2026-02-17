import BaseService from './baseService';

class MessageService extends BaseService {
    constructor() {
        super('messages');
    }

    // Get distress signals
    async getDistressSignals() {
        return this.customGet('/distress');
    }

    // Get messages by node
    async getByNode(nodeId) {
        return this.customGet(`/node/${nodeId}`);
    }

    // Get recent messages
    async getRecent(limit = 10) {
        return this.getAll({ limit, sort: 'desc' });
    }
}

export default new MessageService();