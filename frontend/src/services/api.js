import axios from 'axios';
const ApiFormData = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials:true,
    headers:{
        "Content-Type":"multipart/form-data",
    },
});

const Api=axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers:{
        "Content-Type":"application/json"
    }
});

const config = {
    headers:{
        'authorization': 'Bearer $(localStorage.getItem("token")}'
    }
}

export const createUserApi = (data) => ApiFormData.post("/api/user/register",data);
export const loginUser = (data) => Api.post("/api/user/login", data);
export const searchProducts = (keyword) => Api.get(`/api/user/search?keyword=${encodeURIComponent(keyword)}`);