import api from "./api";

export const registerRequest = (payload) => api.post("/auth/register", payload);
export const loginRequest = (payload) => api.post("/auth/login", payload);
export const meRequest = () => api.get("/auth/me");
export const getGoogleAuthUrl = () => {
  const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";
  return `${serverUrl}/api/auth/google`;
};
