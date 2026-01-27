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

const authConfig = (extraHeaders = {}) => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
    ...extraHeaders,
  },
});

export const loginUser = (data) => Api.post("/api/user/login", data);
export const createUserApi = (data) => Api.post("/api/user/register", data);

export const fetchProducts = () => Api.get("/api/product/getallproducts");
export const fetchCategories = () => Api.get("/api/product/getcategories");
export const addProductApi = (data) => ApiFormData.post("/api/product/addproduct", data, authConfig());
export const updateProductApi = (id, data) => ApiFormData.put(`/api/product/updateProduct/${id}`, data, authConfig());
export const searchProducts = (keyword) => Api.get(`/api/product/search?keyword=${encodeURIComponent(keyword)}`);

export const getProfileApi = () => Api.get("/api/user/profile", authConfig());
export const updateProfileApi = (data) => Api.put("/api/user/profile", data, authConfig());

export const deleteProductApi = (id) => Api.delete(`/api/product/deleteproduct/${id}`)

export const saveShippingApi = (data) => Api.post(`/api/shipping/saveShipping`, data, config);
export const getAllShippingApi =() => Api.get(`/api/shipping/getAllShipping`, config);
export const changePasswordApi = (data) => Api.put('/api/user/change-password', data, authConfig());

export const getProductByIdApi = (id) => Api.get(`/api/product/getProductById/${id}`)

export const  submitQuizApi = (data) => Api.post('/api/quiz/submit', data, authConfig());
export const getQuizResultsApi = () => Api.get('/api/quiz/results', authConfig());

export const deleteMyAccountApi = () =>
  Api.delete("/api/user/deleteuser", authConfig());




export const sendForgotPasswordOtpApi = (data) =>
  Api.post("/api/user/forgotpassword/sendotp", data);




export const verifyForgotPasswordOtpApi = (data) =>
  Api.post("/api/user/forgotpassword/verifyotp", data);




export const resetPasswordApi = (data) =>
  Api.put("/api/user/forgotpassword/resetpassword", data);




