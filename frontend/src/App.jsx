import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Header from './component/Header';
import SearchPage from './pages/SearchPage';
import ForgotPassword from './pages/ForgotPassword';
import AddToCart from './pages/AddtoCart';
import ProductSort from './pages/SortProducts';
import SkinTypeQuiz from './pages/SkinQuiz';
function App() {
  

  return (
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/search" element={<SearchPage/>} />
        <Route path="/forgotpassword" element={<ForgotPassword/>} />
        <Route path="/addtocart" element={<AddToCart/>} />
        <Route path="/sortproducts" element={<ProductSort/>} />
        <Route path="/skinquiz" element={<SkinTypeQuiz/>} />
      </Routes>
    </Router>
  )
}

export default App
