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

    setCartItems((previousItems) => {
      const existingProduct = previousItems.find((item)=>
        item.id === product.id
      );

      if(existingProduct){
        return previousItems.map((item)=>
          item.id === product.id ? {...item, quantity: item.quantity + 1} : item
        );
      }

      return [...previousItems,{...product, quantity: 1}];
    });
    alert("Add Success");
  }

  function removeItemFromCart(productId){
    setCartItems(
      cartItems.filter((item) => item.id !== productId)
    );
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
                    onRemoveItem={removeItemFromCart}
                />
      )}
      <Footer/>
    </>
  );
}

export default App;
