import './App.css';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetils';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CheckOut from './pages/CheckOut';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from './components/Footer';
function App() {
  return (
    <div className="App">
      <Navbar/>
          <ToastContainer 
           position="top-right" 
            autoClose={900}       
          />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path='/checkout' element={<CheckOut/>} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
