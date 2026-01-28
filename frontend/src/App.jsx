import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {Toaster} from "react-hot-toast";
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductViewDetails from './pages/ProductViewDetails';
import ViewCategories from './pages/ViewCategories';
import ChangePassword from './pages/ChangePassword';
import Cart from './pages/Cart';
import EnterShippingDetails from './pages/EnterShippingDetails';


import Header from './component/Header';
import SearchPage from './pages/SearchPage';
import EditProfile from './pages/EditProfile';
import Profile from './pages/Profile';

import ProtectedRoute from "./protected/ProtectedRoute";
import Addproduct from './pages/Addproduct';
import AdminDashboard from "./pages/AdminDashboard";
import Footer from './component/Footer';
import AdminProfile from './pages/AdminProfile';
import AdminEditProfile from './pages/AdminEditProfile';
import ViewReview from './pages/ViewReview';
function App() {

return (
    <Router>
      <Toaster/>
      <Header/>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/userdash" element={<ProtectedRoute allowedRoles={["user"]} element={<Dashboard/>} />}/>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/search" element={<SearchPage/>} />
        <Route path="/productdetails" element={<ProductViewDetails/>} />
        <Route path="/viewcategories" element={<ViewCategories/>} />
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/viewcart" element={<Cart/>} />
        <Route path="/shippingdetails" element={<EnterShippingDetails/>}/>
        <Route path="/editprofile" element={<EditProfile/>} />
        <Route path="/admineditprofile" element={<AdminEditProfile/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/addproduct" element={<ProtectedRoute allowedRoles={["admin"]} element={<Addproduct />} />}/>
        <Route path="/adminprofile" element={<AdminProfile/>} />
       <Route path="/admindash" element={<AdminDashboard />} />
        <Route path="/reviews/:productId" element={<ViewReview />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App