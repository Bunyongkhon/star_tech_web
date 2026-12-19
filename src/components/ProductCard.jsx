
export default function ProductCard ({product}){
    const total = product.price * product.Qty;
    console.log("Product Data:", product);
    return (
        <section>
            <img src={product.image} alt={product.name}
            className="w-full aspect-[4/3] object-cover"
            />
            <div>
                <p>Phone Name: {product.name}</p>
                <p>Price: ${product.price}</p>
               
            </div>
            
        </section>
    )
}