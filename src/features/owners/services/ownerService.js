import api from '../../../services/api';

const resource = '/owners';
export const listOwners = (params) => api.get(resource, { params });
export const getOwner = (id) => api.get(`${resource}/${id}`);
export const createOwner = (payload) => api.post(resource, payload);
export const updateOwner = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteOwner = (id) => api.delete(`${resource}/${id}`);
