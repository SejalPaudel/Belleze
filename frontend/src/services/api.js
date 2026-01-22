import axios from 'axios';
<<<<<<< HEAD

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
=======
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
export const searchProducts = (keyword) => Api.get(`/api/product/search?keyword=${encodeURIComponent(keyword)}`);

export const fetchProducts = () => Api.get("/api/product/getallproducts");
export const fetchCategories = () => Api.get("/api/product/getcategories");

export const deleteProductApi = (id) => Api.delete(`/api/product/deleteproduct/${id}`)