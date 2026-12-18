import axios, { AxiosError } from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json; charset=UTF-8",
  },
});

http.interceptors.response.use(
  (response) => response,

  (error: AxiosError<{ message?: string }>) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Ocurrió un error inesperado";

    console.error("Error en la petición:", message);

    return Promise.reject(error);
  },
);
