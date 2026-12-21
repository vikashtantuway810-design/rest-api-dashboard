
import axios from "axios";

const apiClient = axios.create({
  timeout: 15000,
});

export const sendApiRequest = async (
  method,
  url,
  body = null,
  customHeaders = {},
  token = ""
) => {
  const startTime = performance.now();

  const headers = {
    "Content-Type": "application/json",
    ...customHeaders,
  };

  if (token.trim()) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }

  const response = await apiClient({
    method,
    url,
    headers,
    data: ["POST", "PUT", "PATCH"].includes(method)
      ? body
      : undefined,
  });

  const endTime = performance.now();

  return {
    status: response.status,
    statusText: response.statusText,
    data: response.data,
    responseTime: Math.round(endTime - startTime),
  };
};
