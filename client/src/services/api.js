import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

// Teacher API calls
export const getTeachers = (page = 1, limit = 10) => {
  return api.get('/teachers', { params: { page, limit } });
};

export const getTeacher = (id) => {
  return api.get(`/teachers/${id}`);
};

export const createTeacher = (teacherData) => {
  return api.post('/teachers', teacherData);
};

export const updateTeacher = (id, teacherData) => {
  return api.put(`/teachers/${id}`, teacherData);
};

export const deleteTeacher = (id) => {
  return api.delete(`/teachers/${id}`);
};

// Position API calls
export const getPositions = (page = 1, limit = 10) => {
  return api.get('/teacher-positions', { params: { page, limit } });
};

export const getPosition = (id) => {
  return api.get(`/teacher-positions/${id}`);
};

export const createPosition = (positionData) => {
  return api.post('/teacher-positions', positionData);
};

export const updatePosition = (id, positionData) => {
  return api.put(`/teacher-positions/${id}`, positionData);
};

export const deletePosition = (id) => {
  return api.delete(`/teacher-positions/${id}`);
};

export default api;
