import axios from 'axios'

const baseurl = 'http://127.0.0.1:8000/'
const AxiosInstance = axios.create({
    baseURL: baseurl,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
        accept: "application/json"
    }


})

AxiosInstance.interceptors.response.use(
  response => response,
  error => {
    console.error("❌ API Error:", error.response?.data);  // <-- Shows exact server message
    return Promise.reject(error);
  }
);

export default AxiosInstance