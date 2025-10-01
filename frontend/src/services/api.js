import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const getMechanics = (params = {}) => api.get('/mechanics', { params });
export const getMechanicById = (id) => api.get(`/mechanics/${id}`);
export const registerMechanic = (mechanicData) => api.post('/mechanics', mechanicData);
export const addReview = (id, reviewData, token) => 
  api.post(`/mechanics/${id}/reviews`, reviewData, {
    headers: { 'x-auth-token': token }
  });

export const registerUser = (userData) => api.post('/auth/register', userData);
export const loginUser = (userData) => api.post('/auth/login', userData);