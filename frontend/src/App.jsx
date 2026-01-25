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
import ForgotPassword from './pages/ForgotPassword';
import AddToCart from './pages/AddtoCart';
import ProductSort from './pages/SortProducts';
import SkinTypeQuiz from './pages/SkinQuiz';
import EditReview from './pages/EditReview';
import ViewProductList from './pages/ViewProductList';

function App() {
  

  return (
    <Router>
      <Header/>
      <Toaster/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/productdetails" element={<ProductViewDetails/>} />
        <Route path="/viewcategories" element={<ViewCategories/>} />
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/viewcart" element={<Cart/>} />
        <Route path="/shippingdetails" element={<EnterShippingDetails/>} />
        
        


        <Route path="/search" element={<SearchPage/>} />
        <Route path="/forgotpassword" element={<ForgotPassword/>} />
        <Route path="/addtocart" element={<AddToCart/>} />
        <Route path="/sortproducts" element={<ProductSort/>} />
        <Route path="/skinquiz" element={<SkinTypeQuiz/>} />
        <Route path="/editreview" element={<EditReview/>} />
        <Route path="/viewproductlist" element={<ViewProductList/>} />
        

      </Routes>
    </Router>
  )
}

export default App
