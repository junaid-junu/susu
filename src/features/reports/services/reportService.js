import api from '../../../services/api';

const resource = '/reports';
export const listReports = (params) => api.get(resource, { params });
export const getReport = (id) => api.get(`${resource}/${id}`);
export const createReport = (payload) => api.post(resource, payload);
export const updateReport = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteReport = (id) => api.delete(`${resource}/${id}`);
