import api from '../../../services/api';

const resource = '/facility-requests';
export const listRequests = (params) => api.get(resource, { params });
export const getRequest = (id) => api.get(`${resource}/${id}`);
export const createRequest = (payload) => api.post(resource, payload);
export const updateRequest = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteRequest = (id) => api.delete(`${resource}/${id}`);
