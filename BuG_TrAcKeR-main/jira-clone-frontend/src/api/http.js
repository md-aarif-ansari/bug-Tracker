import axios from "axios";
import { getToken, clearToken } from "../utils/token";

// Create Axios Instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
});

// Request Interceptor: Attach JWT Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("API Request Interceptor Error:", error);
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("API Response Interceptor Error:", error);
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      console.log(`[API Error] Status: ${status}`, data);

      if (status === 401) {
        clearToken();
        window.dispatchEvent(new Event("auth:logout"));
      }
    } else {
      console.log("[API Error] Network or CORS error", error.message);
    }
    return Promise.reject(error);
  }
);

// Fetch-compatible wrapper to prevent changes in other files
export async function http(url, options = {}) {
  try {
    const method = (options.method || "GET").toUpperCase();
    const headers = options.headers || {};

    let data = undefined;
    if (options.body) {
      try {
        data = JSON.parse(options.body);
      } catch (e) {
        data = options.body;
      }
    }

    const config = {
      url: url,
      method: method,
      headers: headers,
      data: data,
    };

    const response = await axiosInstance(config);

    return {
      ok: true,
      status: response.status,
      statusText: response.statusText,
      json: async () => response.data,
    };
  } catch (error) {
    if (error.response) {
      return {
        ok: false,
        status: error.response.status,
        statusText: error.response.statusText || "Request failed",
        json: async () => error.response.data,
      };
    }
    return {
      ok: false,
      status: 500,
      statusText: error.message || "Network Error",
      json: async () => ({ message: error.message || "Network Error" }),
    };
  }
}
