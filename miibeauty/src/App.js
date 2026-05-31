
import { BrowserRouter, Routes, Route } from "react-router-dom";
import{useState} from "react"
import '@fortawesome/fontawesome-free/css/all.min.css';
import Navbar from "./components/Navbar";
import Beauty from "./pages/Home";
import Makeup from "./pages/Makeup";
import Skincare from "./pages/Skincare";
import Lips from "./pages/Lips";
import Eyes from "./pages/Eyes";
import Face from"./pages/Face";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Contact from"./pages/Contact";

function App() { 
  const [cart, setCart]=useState([]);
  const addToCart=(product)=>{
    setCart([...cart,product]);
  };
  const removeFromCart=(index)=>{
    const updatedCart=
    cart.filter((item ,i)=> i===index);

    setCart(updatedCart);
  }
  return (
    <BrowserRouter>

      <Navbar cart={cart}/>

      <Routes>

        <Route path="/" element={<Beauty addToCart={addToCart} />} />

        <Route path="/makeup" element={<Makeup addToCart={addToCart}  />} />

        <Route path="/skincare" element={<Skincare addToCart={addToCart}  />} />

        <Route path="/lips" element={<Lips addToCart={addToCart} />} />

        <Route path="/eyes" element={<Eyes addToCart={addToCart} />} />

       <Route path="/face" element={<Face addToCart={addToCart} />} />

        <Route path="/about" element={<About   />} />

        <Route path="/cart" element={<Cart cart={cart} 
        removeFromCart={removeFromCart} />} />

        <Route path="/contact" element={<Contact   />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;