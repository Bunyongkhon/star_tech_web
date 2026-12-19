import { useState } from "react";



import "tailwindcss";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Footer from "./components/Footer"
import Navbar from "./components/Navbar";


function App() {
  const [cartItems, setCartItems] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  function handleAddToCart(product){
    alert("Add Success");
    setCartItems([...cartItems, product]);
  }
  return (
    <>
      <Navbar />
      
      {currentPage === "home" && (
                <Home
                    onAddToCart={handleAddToCart}
                    onViewCart={() => setCurrentPage("cart")}
                />
            )}

            {currentPage === "cart" && (
                <Cart
                    cartItems={cartItems}
                    onViewHome={() => setCurrentPage("home")}
                />
      )}
      <Footer/>
    </>
  );
}

export default App;
