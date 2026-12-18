import api from '../../../services/api';

const resource = '/feedback';
export const listReviews = (params) => api.get(resource, { params });
export const getReview = (id) => api.get(`${resource}/${id}`);
export const createReview = (payload) => api.post(resource, payload);
export const updateReview = (id, payload) => api.put(`${resource}/${id}`, payload);
export const deleteReview = (id) => api.delete(`${resource}/${id}`);
