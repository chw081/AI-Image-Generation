const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const apiFetch = (path, options) =>
    fetch(`${API_URL}${path}`, options);

export default API_URL;
