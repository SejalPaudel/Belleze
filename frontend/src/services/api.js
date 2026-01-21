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

const authConfig = {
    headers:{
        'authorization': `Bearer ${localStorage.getItem("token")||""}`,
    }
}

export const createUserApi = (data) => ApiFormData.post("/api/user/register",data);
export const getAllProductsApi = () => Api.get("/api/product/getProducts");
export const addProductApi = (data) => ApiFormData.post("/api/product/addproduct",data,authConfig);
export const updateProductApi = (id, data) => ApiFormData.post(`/api/product/updateProduct/${id}`,data,authConfig);
export const getProfileApi = () => Api.get("/api/user/profile",authConfig());
export const updateProfileApi = (formData) => Api.put("/api/user/profile", data,authConfig);
export const loginUser = (data) => Api.post("/api/user/login", data);
export const searchProducts = (keyword) => Api.get(`/api/product/search?keyword=${encodeURIComponent(keyword)}`);

export const fetchProducts = () => Api.get("/api/product/getallproducts");
export const fetchCategories = () => Api.get("/api/product/getcategories");

