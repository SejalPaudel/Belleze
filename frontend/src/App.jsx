import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
<<<<<<< HEAD
import ProductViewDetails from './pages/ProductViewDetails';
import ViewCategories from './pages/ViewCategories';
import ChangePassword from './pages/ChangePassword';
import Cart from './pages/Cart';
import EnterShippingDetails from './pages/EnterShippingDetails';

import {Toaster} from 'react-hot-toast'
=======
import Header from './component/Header';
import SearchPage from './pages/SearchPage';
>>>>>>> 28a82d81722b20708b24bbac7c6f4dd78336cc5e

function App() {
  

  return (
    <Router>
<<<<<<< HEAD
      <Toaster/>
=======
      <Header/>
>>>>>>> 28a82d81722b20708b24bbac7c6f4dd78336cc5e
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
<<<<<<< HEAD
        <Route path="/productdetails" element={<ProductViewDetails/>} />
        <Route path="/viewcategories" element={<ViewCategories/>} />
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/viewcart" element={<Cart/>} />
        <Route path="/shippingdetails" element={<EnterShippingDetails/>} />
        
        

=======
        <Route path="/search" element={<SearchPage/>} />
>>>>>>> 28a82d81722b20708b24bbac7c6f4dd78336cc5e
      </Routes>
    </Router>
  )
}

export default App
