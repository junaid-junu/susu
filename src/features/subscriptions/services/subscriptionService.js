import api from '../../../services/api';

const resource = '/subscriptions';
export const listSubscriptions = (params) => api.get(resource, { params });
export const getSubscription = (id) => api.get(`${resource}/${id}`);
export const createSubscription = (payload) => api.post(resource, payload);
export const updateSubscription = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteSubscription = (id) => api.delete(`${resource}/${id}`);
