import api from "./api";

export const getUserById = (id) => api.get(`/users/${id}`);
export const toggleFollow = (id) => api.put(`/users/${id}/follow`);
