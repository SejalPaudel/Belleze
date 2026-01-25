import { useState } from "react";
import shampooImg from "../assets/shampoo.jpeg";

const products = [
  {
    id: 1,
    name: "Glow Face Serum",
    price: 1200,
    stock: 4,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd"
  },
  {
    id: 2,
    name: "Matte Lipstick",
    price: 850,
    stock: 7,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
  },
  {
    id: 3,
    name: "Herbal Shampoo",
    price: 950,
    stock: 6,
    image: shampooImg
  }
];

export default function AddToCart() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    if (product.stock === 0) {
      setMessage("❌ Product is out of stock");
      return;
    }

    setCart([...cart, product]);
    setMessage("✅ Item added to cart");

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Beauty Products</h1>

        {/* Cart Icon */}
        <div className="relative text-3xl">
          🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
              {cart.length}
            </span>
          )}
        </div>
      </div>

      {/* Success / Error Message */}
      {message && (
        <div className="mb-4 text-center text-sm font-semibold text-green-600">
          {message}
        </div>
      )}

      {/* Product List */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-40 w-full object-cover rounded mb-3"
            />

            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-pink-600 font-bold">
              Rs. {product.price}
            </p>

            <p className="text-sm text-gray-500 mb-3">
              {product.stock > 0
                ? `In Stock (${product.stock})`
                : "Out of Stock"}
            </p>

            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className={`w-full py-2 rounded text-white ${
                product.stock === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-pink-600 hover:bg-pink-700"
              }`}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
