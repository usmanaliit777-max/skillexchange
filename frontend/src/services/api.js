import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8000'
});

export const registerUser = (data) =>
    API.post('/register', data);

export const loginUser = (data) =>
    API.post('/login', data);

export const guestLogin = () =>
    API.post('/guest/login');

export const getUser = (id) =>
    API.get(`/user/${id}`);

export const getAllUsers = () =>
    API.get('/users');

export const addSkill = (userId, data) =>
    API.post(`/skill/add/${userId}`, data);

export const getMatches = (userId) =>
    API.get(`/matches/${userId}`);
export const googleLoginAPI = (data) =>
    API.post('/google/login', data);