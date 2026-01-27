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
const authConfig ={
    headers: {
        "authorization" : `Bearer ${localStorage.getItem("token")}`
    }
}

export const saveShippingApi = (data) => Api.post(`/api/shipping/saveShipping`, data, authConfig());
export const getAllShippingApi =() => Api.get(`/api/shipping/getAllShipping`, authConfig());
export const changePasswordApi = (data) => Api.put('/api/user/changepassword', data,authConfig());
export const placeOrderApi = (data) => Api.post("/api/orders/place", data, authConfig());
export const getOrdersApi = (userId) => Api.get(`/api/orders/get_all?user_id=${userId}`, authConfig());

export const createUserApi = (data) => ApiFormData.post("/api/user/register",data);
export const loginUser = (data) => Api.post("/api/user/login", data);
export const searchProducts = (keyword) => Api.get(`/api/product/search?keyword=${encodeURIComponent(keyword)}`);

export const fetchProducts = () => Api.get("/api/product/getallproducts");
export const fetchCategories = () => Api.get("/api/product/getcategories");

export const getProductDetailsApi = (id) => {
  if (!id) throw new Error("Product ID is required");
  return Api.get(`/api/product/productdetails/${id}`);
};

export const getCartByUserApi = () => Api.get("/api/cart/get", authConfig());

export const getOrderDetailsApi = (orderId) => {
  if (!orderId) throw new Error("Order ID is required");
  return Api.get("/api/order/getorder", {
    params: { orderId }, 
    withCredentials: true, 
  });
};
