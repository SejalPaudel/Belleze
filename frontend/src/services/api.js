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
export const updateProfileApi = (formData) => ApiFormData.put("/api/user/profile", formData, authConfig());
export const updateCartQuantity = (productId, quantity ) => Api.put(`/api/cart/updateCart/${productId}`, { quantity }, authConfig());
export const addToCartApi = (data) => Api.post("/api/cart/add", data, authConfig());
export const getCartByUserApi = (userId) => Api.get(`/api/cart/get/${userId}`, authConfig());
export const clearCartApi = () => Api.delete("/api/cart/clearcart", authConfig());

export const deleteProductApi = (id) => Api.delete(`/api/product/deleteproduct/${id}`, authConfig())

export const saveShippingApi = (data) => Api.post(`/api/shipping/saveShipping`, data, authConfig());
export const getAllShippingApi =() => Api.get(`/api/shipping/getAllShipping`, config);
export const changePasswordApi = (data) => Api.put('/api/user/change-password', data, authConfig());
export const getProductReviewsApi = (productId) => Api.get(`/api/reviews/${productId}`);