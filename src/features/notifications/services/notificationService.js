import api from '../../../services/api';

const resource = '/notifications';
export const listNotifications = (params) => api.get(resource, { params });
export const getNotification = (id) => api.get(`${resource}/${id}`);
export const createNotification = (payload) => api.post(resource, payload);
export const updateNotification = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteNotification = (id) => api.delete(`${resource}/${id}`);
