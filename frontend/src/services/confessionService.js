import api from "./api";

export const fetchConfessions = () => api.get("/confessions");
export const createConfession = (payload) => api.post("/confessions", payload);
export const deleteConfession = (id) => api.delete(`/confessions/${id}`);
export const likeConfession = (id) => api.put(`/confessions/${id}/like`);
