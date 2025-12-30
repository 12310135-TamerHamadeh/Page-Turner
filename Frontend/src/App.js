import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Books from "./Pages/Books";
import Cart from "./Pages/Cart";
import AddBook from "./Pages/AddBook";
import { CartProvider } from "./Context/CartContext";


function App() {
  return (
    <Router>
      <CartProvider>
      <Navbar />
      <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} /> 
            <Route path="/addbooks" element={<AddBook />} /> 
      </Routes> 
      <Footer />
      </CartProvider>
    </Router>
  );
}

export default App;