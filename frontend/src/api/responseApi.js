import api from "./axios";

// Submit Response
export const submitResponse = (data) =>
  api.post("/responses", data);

// Get Responses
export const getResponses = (formId) =>
  api.get(`/responses/${formId}`);
