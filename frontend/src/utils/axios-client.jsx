import axios from "axios";

const LOCAL_SERVER_URL = "http://127.0.0.1:5000/";

const axiosClient = axios.create({
  baseURL: LOCAL_SERVER_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token){
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;

});

export default axiosClient;