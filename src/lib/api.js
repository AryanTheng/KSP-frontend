import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

export const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem("refresh_token");
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refresh_token: refreshToken });
          localStorage.setItem("access_token", data.access_token);
          localStorage.setItem("refresh_token", data.refresh_token);
          original.headers.Authorization = `Bearer ${data.access_token}`;
          return api(original);
        } catch {
          localStorage.clear();
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

// --- Cases ---
export const listCases = (params) => api.get("/cases", { params }).then((r) => r.data);
export const getCase = (id) => api.get(`/cases/${id}`).then((r) => r.data);
export const getFullCase = (id) => api.get(`/cases/${id}/full`).then((r) => r.data);
export const createCase = (payload) => api.post("/cases", payload).then((r) => r.data);
export const updateCase = (id, payload) => api.patch(`/cases/${id}`, payload).then((r) => r.data);
export const addComplainant = (id, payload) => api.post(`/cases/${id}/complainants`, payload).then((r) => r.data);
export const addVictim = (id, payload) => api.post(`/cases/${id}/victims`, payload).then((r) => r.data);
export const addAccused = (id, payload) => api.post(`/cases/${id}/accused`, payload).then((r) => r.data);
export const addArrest = (id, payload) => api.post(`/cases/${id}/arrests`, payload).then((r) => r.data);
export const addActSection = (id, payload) => api.post(`/cases/${id}/act-sections`, payload).then((r) => r.data);
export const fileChargesheet = (id, payload) => api.post(`/cases/${id}/chargesheets`, payload).then((r) => r.data);

// --- Lookups ---
export const listLookupTables = () => api.get("/lookups").then((r) => r.data);
export const listLookupValues = (table) => api.get(`/lookups/${table}`).then((r) => r.data);

// --- Evidence ---
export const uploadEvidence = (caseId, file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post(`/cases/${caseId}/evidence`, form, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
};

// --- AI Query ---
export const askQuery = (question) => api.post("/query/ask", { question }).then((r) => r.data);

// --- Auth ---
export const exchangeCatalystIdentity = (kgid) => api.post(`/auth/exchange/${kgid}`).then((r) => r.data);
