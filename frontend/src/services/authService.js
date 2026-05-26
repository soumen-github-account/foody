
import axios from 'axios'

const API_URL = "http://localhost:8000/api/auth";

export const register = (user) => {
    return axios.post(`${API_URL}/register`, user);
}

export const login = (user) => {
    return axios.post(`${API_URL}/login`, user)
}

export const getMe = (token) => {
  return axios.get(`${API_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

