import cattablet from "../assets/cattablet.jpeg"
import catphone from "../assets/catphone.jpeg"
import cataccessory from "../assets/cataccessory.jpeg"
import promax18 from "../assets/18promax.jpeg";
import sumsong from "../assets/sumsong26.jpeg";
import vivo from "../assets/vivo.jpeg";
import xoime from "../assets/xoime.jpeg";

import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";






function Home (){
    const categories = [
        {src: catphone, alt:"Phone"},
        {src: cattablet, alt:"Tablets"},
        {src: cataccessory, alt:"Accessories"}
    ]
    const card ={
        image: catphone,
        name :"17 promax",
        category:"phone",
        brand:"Apple",
        price:1700,
        Qty: 2,
        stock: true
    };
    const phone = [
        {
            id: 1,
            image: promax18,
            name :"18 pro max",
            category: "phone",
            brand:"Apple",
            price: 1800,
            stock: false
        },
        {
            id: 2,
            image: sumsong,
            name :"26 Ultra",
            category: "phone",
            brand:"Samsung",
            price: 1800,
            stock: true
        },
        {
            id: 3,
            image: vivo,
            name :"Vivo",
            category: "phone",
            brand:"Vivo",
            price: 1800,
            stock: true
        },
        {
            id: 4,
            image: xoime,
            name :"Xoime",
            category: "phone",
            brand:"Xoime",
            price: 1800,
            stock: true
        }
    ]
    function handleAddToCart(product){
        alert("Product Name : "+product.name+"// Product Price : $"+ product.price);
    }
    
    return(
        <main>
            
            <section className="border"> 
                <Navbar />
                <HeroSlider/>

                <h1>Product Feature</h1>
                <div className="shadow-lg rounded flex m-20 gap-4">
                    {phone
                    .map((phoneItem)=>(
                        <article key={phoneItem.id} className="min-w-0 flex-1 p-2">
                            <ProductCard 
                            product={phoneItem}
                            />
                            {phoneItem.stock ? (<p className="bg-green-300">In Stock</p>) : (<p className="bg-red-300">Out Stock</p>)}
                            {phoneItem.stock && (<button className="bg-blue-400 rounded p-2 cursor-pointer" onClick={() => handleAddToCart(phoneItem)}>Add to Cart</button>)}
                        </article>
                    ))}
                    
                    
                </div>
                <h1>Categories </h1>
                <div className="shadow-lg rounded flex m-20 gap-4">
                    
                    <ProductCard product={card}/>

                </div>
                <h1>New Arrivals</h1>
                <div className="shadow-lg rounded flex m-20 gap-4">
                    
                    {categories.map((item) => (
                        <article key={item.alt} className="min-w-0 flex-1 border">
                            <img 
                            src={item.src}
                            alt={item.alt}
                            className="w-full aspect-[4/3] object-cover"
                            />
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Home;