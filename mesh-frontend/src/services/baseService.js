import api from './api';

class BaseService {
    constructor(resource) {
        this.resource = resource;
        this.api = api;
    }

    // Get all records
    async getAll(params = {}) {
        try {
            const response = await this.api.get(`/${this.resource}`, { params });
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error fetching ${this.resource}:`, error);
            throw error;
        }
    }

    // Get single record
    async getById(id) {
        try {
            const response = await this.api.get(`/${this.resource}/${id}`);
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error fetching ${this.resource} ${id}:`, error);
            throw error;
        }
    }

    // Create new record
    async create(data) {
        try {
            const response = await this.api.post(`/${this.resource}`, data);
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error creating ${this.resource}:`, error);
            throw error;
        }
    }

    // Update record
    async update(id, data) {
        try {
            const response = await this.api.put(`/${this.resource}/${id}`, data);
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error updating ${this.resource} ${id}:`, error);
            throw error;
        }
    }

    // Delete record
    async delete(id) {
        try {
            const response = await this.api.delete(`/${this.resource}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error deleting ${this.resource} ${id}:`, error);
            throw error;
        }
    }

    // Custom GET request
    async customGet(endpoint, params = {}) {
        try {
            const response = await this.api.get(`/${this.resource}${endpoint}`, { params });
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error in custom GET ${endpoint}:`, error);
            throw error;
        }
    }

    // Custom POST request
    async customPost(endpoint, data = {}) {
        try {
            const response = await this.api.post(`/${this.resource}${endpoint}`, data);
            return response.data.data || response.data;
        } catch (error) {
            console.error(`Error in custom POST ${endpoint}:`, error);
            throw error;
        }
    }
}

export default BaseService;