import { useState } from "react";



import "tailwindcss";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Footer from "./components/Footer"
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";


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


  // Increase function for add to cart 
  function handleIncreaseQuantity(productId){
    setCartItems((previousItems) =>
      previousItems.map((item)=>
      item.id === productId ?
      {...item, quantity: item.quantity + 1}
      : item
    )
    );
  }



  // Decrease function for add to cart 

  function handleDecreaseQuantity(productId){
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId ?
        {...item, quantity: Math.max(1,item.quantity - 1)}
        :item
      )
    );
  }
  
  function removeItemFromCart(productId){
    setCartItems((previousItems)=>
      previousItems.filter((item) => item.id !== productId)
    );
  }
  return (
    <>
      <Navbar />
      <ProductForm/>
      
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
                    onIncrease={handleIncreaseQuantity}
                    onDecrease={handleDecreaseQuantity}
                />
      )}
      <Footer/>
    </>
  );
}

export default App;
