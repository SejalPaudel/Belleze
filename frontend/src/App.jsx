import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {Toaster} from "react-hot-toast";
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Header from './component/Header';
import EditProfile from './pages/EditProfile';
import Profile from './pages/Profile';
import Addproduct from './pages/Addproduct';
function App() {
  

  return (
    <Router>
      <Toaster/>
      <Header/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/editprofile" element={<EditProfile/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/addproduct" element={<Addproduct/>} />
      </Routes>
    </Router>
  )
}

export default App
