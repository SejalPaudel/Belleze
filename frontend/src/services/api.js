import axios from 'axios';

const ApiFormData = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers:{
        "Content-Type" : "multipart/form-data",
    },
});//for image upload json
const Api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers:{
    "Content-Type": "application/json"
  }
});//for plane json
const config ={
    headers: {
        "authorization" : `Bearer ${localStorage.getItem("token")}`
    }
}

export const saveShippingApi = (data) => Api.post(`/api/shipping/saveShipping`, data, config);
export const getAllShippingApi =() => Api.get(`/api/shipping/getAllShipping`, config);
export const changePasswordApi = (data) => Api.put('/api/user/change-password', data, getConfig());