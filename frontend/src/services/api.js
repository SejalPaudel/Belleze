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
        'authorization': `Bearer ${localStorage.getItem("token")||""}`,
    }
}

export const createUserApi = (data) => Api.post("/api/user/register",data);
export const getAllProductsApi = () => Api.get("/api/product/getProducts");
export const addProductApi = (formData) => ApiFormData.post("/api/product/addproduct", formData, config);
export const updateProductApi = (id, formData) => ApiFormData.post(`/api/product/updateProduct/${id}`,formData,config);