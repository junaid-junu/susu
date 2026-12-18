import api from '../../../services/api';

const resource = '/facilities';
export const listFacilities = (params) => api.get(resource, { params });
export const getFacilitie = (id) => api.get(`${resource}/${id}`);
export const createFacilitie = (payload) => api.post(resource, payload);
export const updateFacilitie = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteFacilitie = (id) => api.delete(`${resource}/${id}`);
