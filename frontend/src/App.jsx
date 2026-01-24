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
import ProtectedRoute from './protected/ProtectedRoute';
import Footer from './component/Footer';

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
        <Route path="/productdetails" element={<ProductViewDetails/>} />
        <Route path="/viewcategories" element={<ViewCategories/>} />
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/viewcart" element={<Cart/>} />
        <Route path="/shippingdetails" element={<EnterShippingDetails/>} />
        <Route path="/search" element={<SearchPage/>} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
