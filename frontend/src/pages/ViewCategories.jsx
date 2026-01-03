import { useState } from "react";

export default function ViewCategories() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { _id: 1, name: "Skincare" },
    { _id: 2, name: "Makeup" },
    { _id: 3, name: "Hair Care" },
    { _id: 4, name: "Fragrance" }
  ];

  const productsByCategory = {
    Skincare: [
      {
        _id: 1,
        name: "Glow Face Serum",
        price: 2999,
        image:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
      }
    ],
    Makeup: [],
    "Hair Care": [
      {
        _id: 2,
        name: "Herbal Shampoo",
        price: 1499,
        image:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
      }
    ],
    Fragrance: [
      {
        _id: 3,
        name: "Rose Perfume",
        price: 3999,
        image:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
      }
    ]
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* TITLE */}
        <h1 className="text-4xl font-semibold text-pink-900 mb-12">
          Shop by Category
        </h1>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat.name)}
              className="bg-pink-100 hover:bg-pink-200 transition rounded-[2rem] shadow-md p-10 text-center"
            >
              <h2 className="text-xl font-semibold text-pink-900">
                {cat.name}
              </h2>
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        {selectedCategory && (
          <div className="space-y-10">

            <h2 className="text-3xl font-semibold text-pink-900">
              {selectedCategory}
            </h2>

            {productsByCategory[selectedCategory].length === 0 ? (
              <p className="text-lg text-pink-700 italic">
                No products
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                {productsByCategory[selectedCategory].map((product) => (
                  <div
                    key={product._id}
                    className="bg-pink-100 rounded-[2.5rem] shadow-lg p-6"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover rounded-3xl mb-6"
                    />

                    <h3 className="text-xl font-semibold text-pink-900 mb-2">
                      {product.name}
                    </h3>

                    <p className="text-pink-700">
                      Rs. {product.price}
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
