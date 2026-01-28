import { useState } from "react";
import sunscreamImg from "../assets/sunscream.jpeg";
import shampooImg from "../assets/shampoo.jpeg";


const productData = [
  {
    id: 1,
    name: "Glow Face Serum",
    price: 1200,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd"
  },
  {
    id: 2,
    name: "Matte Lipstick",
    price: 850,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
  },
  {
    id: 3,
    name: "Herbal Shampoo",
    price: 950,
    rating: 4.8,
    image: shampooImg
  },
  {
    id: 4,
    name: "Sunscream SPF 50",
    price: 1100,
    rating: 4.5,
    image: sunscreamImg
  }
];

export default function ProductSort() {
  const [sortType, setSortType] = useState("default");

  const sortedProducts = [...productData].sort((a, b) => {
    if (sortType === "priceLow") return a.price - b.price;
    if (sortType === "priceHigh") return b.price - a.price;
    if (sortType === "popular") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Sort Beauty Products
      </h1>

      {/* Sort Dropdown */}
      <div className="flex justify-end mb-6">
        <select
          className="border p-2 rounded"
          value={sortType}
          onChange={e => setSortType(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="popular">Popularity</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {sortedProducts.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover rounded-t-lg"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold">
                {product.name}
              </h2>

              <p className="text-pink-600 font-bold">
                Rs. {product.price}
              </p>

              <p className="text-yellow-500 text-sm">
                ⭐ {product.rating}
              </p>

              <button
                className="mt-4 w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
