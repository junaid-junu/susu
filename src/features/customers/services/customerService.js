import api from '../../../services/api';

const resource = '/customers';
export const listCustomers = (params) => api.get(resource, { params });
export const getCustomer = (id) => api.get(`${resource}/${id}`);
export const createCustomer = (payload) => api.post(resource, payload);
export const updateCustomer = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteCustomer = (id) => api.delete(`${resource}/${id}`);
