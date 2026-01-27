import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductViewDetails from './pages/ProductViewDetails';
import ViewCategories from './pages/ViewCategories';
import ChangePassword from './pages/ChangePassword';
import Cart from './pages/Cart';
import EnterShippingDetails from './pages/EnterShippingDetails';
import {Toaster} from 'react-hot-toast'
import Header from './component/Header';
import SearchPage from './pages/SearchPage';
import AddReview from './pages/AddReview';
import ViewOrders from './pages/ViewOrders';
import PlaceOrder from './pages/placeOrder';
import ViewAllUsers from './pages/ViewAllUsers';
import OrderHistory from './pages/OrderHistory';
import ProtectedRoute from "./protected/ProtectedRoute";
import ViewAdminOrder from './pages/ViewAdminOrder';
import UserOrderDetails from './pages/UserOrderDetails';


function App() {
  

  return (
    <Router>
      <Toaster/>
      <Header/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/productdetails" element={<ProductViewDetails/>} />
        <Route path="/shop" element={<ViewCategories/>} />
        <Route path="/changepassword" element={<ProtectedRoute allowedRoles={["user","admin"]}element={<ChangePassword/>} />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/shipping" element={<EnterShippingDetails/>} />
        <Route path="/search" element={<SearchPage/>} />
        <Route path="/addreview" element={<AddReview/>} />
        <Route path="/orders" element={<ViewOrders/>} />
        <Route path="/placeorders" element={<PlaceOrder/>} />
        <Route path="/viewallusers" element={<ViewAllUsers/>} />
        <Route path="/vieworderhistory" element={<OrderHistory/>} />
        <Route path="/viewadminorder" element={<ViewAdminOrder/>} />
        <Route path="/orderdetails/:orderId" element={<UserOrderDetails/>} />
        


      </Routes>
    </Router>
  )
}

export default App
