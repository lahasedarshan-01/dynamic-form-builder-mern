import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Create Form
export const createForm = (data) =>
  API.post("/forms", data);

// Get All Forms
export const getForms = () =>
  API.get("/forms");

// Get Single Form
export const getForm = (id) =>
  API.get(`/forms/${id}`);

// Update Form
export const updateForm = (id, data) =>
  API.put(`/forms/${id}`, data);

// Delete Form
export const deleteForm = (id) =>
  API.delete(`/forms/${id}`);

export default API;