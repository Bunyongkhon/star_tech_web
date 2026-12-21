export default function Cart({ cartItems, onViewHome, onRemoveItem }) {

    return (
        <main className="p-5">

            <h1 className="text-3xl font-bold mb-5 mt-5">
                My Shopping Cart
            </h1>

            <button
                onClick={onViewHome}
                className="bg-blue-500 text-white p-2 rounded mb-5"
            >
                Back to Home
            </button>

            {cartItems.length === 0 ? (
                <p>Your Cart is Empty!</p>
            ) : (
                cartItems.map((item, index) => (
                    <article
                        key={`${item.id}-${index}`}
                        className="border p-4 mb-3 flex gap-4 items-center">

                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 object-cover"
                        />

                        <div>
                            <h2 className="font-bold text-xl">
                                {item.name}
                            </h2>

                            <p>Brand: {item.brand}</p>

                            <p>Price: ${item.price}</p>
                            <p>Quantity :{item.quantity}</p>
                        </div>
                        <button onClick={()=>onRemoveItem(item.id)}
                        className="p-2 rounded bg-red-500 text-white font-bold items-center self-center h-fit ml-auto cursor-pointer">Remove</button>

                    </article>
                ))
            )}

        </main>
    );
}