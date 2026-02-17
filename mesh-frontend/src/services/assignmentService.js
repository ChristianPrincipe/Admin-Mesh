import api from './api';

const assignmentService = {
    // Get all assignments
    getAssignments: async (filters = {}) => {
        try {
            const params = new URLSearchParams(filters).toString();
            const response = await api.get(`/assignments?${params}`);
            return response.data.data;
        } catch (error) {
            console.error('Error fetching assignments:', error);
            throw error;
        }
    },

    // Get single assignment
    getAssignment: async (id) => {
        try {
            const response = await api.get(`/assignments/${id}`);
            return response.data.data;
        } catch (error) {
            console.error('Error fetching assignment:', error);
            throw error;
        }
    },

    // Create assignment
    createAssignment: async (data) => {
        try {
            const response = await api.post('/assignments', data);
            return response.data.data;
        } catch (error) {
            console.error('Error creating assignment:', error);
            throw error;
        }
    },

    // Update assignment
    updateAssignment: async (id, data) => {
        try {
            const response = await api.put(`/assignments/${id}`, data);
            return response.data.data;
        } catch (error) {
            console.error('Error updating assignment:', error);
            throw error;
        }
    },

    // Complete assignment
    completeAssignment: async (id) => {
        try {
            const response = await api.post(`/assignments/${id}/complete`);
            return response.data;
        } catch (error) {
            console.error('Error completing assignment:', error);
            throw error;
        }
    }
};

export default assignmentService;