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


export const placeOrderApi = (data) => Api.post("/api/orders/place", data, authConfig());
export const getOrdersApi = (userId) => Api.get(`/api/orders/get_all?user_id=${userId}`, authConfig());

export const loginUser = (data) => Api.post("/api/user/login", data);
export const createUserApi = (data) => Api.post("/api/user/register", data);

export const fetchProducts = () => Api.get("/api/product/getallproducts");
export const fetchCategories = () => Api.get("/api/product/getcategories");
export const addProductApi = (data) => ApiFormData.post("/api/product/addproduct", data, authConfig());
export const updateProductApi = (id, data) => ApiFormData.put(`/api/product/updateProduct/${id}`, data, authConfig());
export const searchProducts = (keyword) => Api.get(`/api/product/search?keyword=${encodeURIComponent(keyword)}`);

export const getProfileApi = () => Api.get("/api/user/profile", authConfig());
export const updateProfileApi = (data) => Api.put("/api/user/profile", data, authConfig());

export const updateCartQuantity = (productId, quantity ) => Api.put(`/api/cart/updateCart/${productId}`, { quantity }, authConfig());
export const addToCartApi = (data) => Api.post("/api/cart/add", data, authConfig());
export const getCartByUserApi = (userId) => Api.get(`/api/cart/get/${userId}`, authConfig());
export const clearCartApi = () => Api.delete("/api/cart/clearcart", authConfig());

export const deleteProductApi = (id) => Api.delete(`/api/product/deleteproduct/${id}`, authConfig())

export const saveShippingApi = (data) => Api.post(`/api/shipping/saveShipping`, data, authConfig());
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


export const getProductDetailsApi = (id) => Api.get(`/api/product/productdetails/${id}`);

export const getProductsByCategoryApi = (category) => {
  if (!category) throw new Error("Category is required");
  return Api.get(`/api/product/getproductsbycategory/${encodeURIComponent(category)}`);
};

//Wishlist APIs
export const addToWishListApi = (data) => Api.post("/api/wishlist/addwishlist", data, authConfig());
export const getWishListApi = () => Api.get("/api/wishlist/getwishlist", authConfig());
export const removeFromWishListApi = (productId) => Api.delete(`/api/wishlist/removewishlist/${productId}`, authConfig());
export const moveToCartApi = (productId) => Api.post(`/api/wishlist/movetocart/${productId}`, {}, authConfig());
export const editProductApi = (productId, data) => ApiFormData.put(`/api/product/updateProduct/${productId}`, data, authConfig);
export const updateReviewApi = (reviewId, data) => Api.put(`/api/review/updatereview/${reviewId}`, data, authConfig());

