import api from '../../../services/api';

const resource = '/settings';
export const listSettings = (params) => api.get(resource, { params });
export const getSetting = (id) => api.get(`${resource}/${id}`);
export const createSetting = (payload) => api.post(resource, payload);
export const updateSetting = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteSetting = (id) => api.delete(`${resource}/${id}`);
