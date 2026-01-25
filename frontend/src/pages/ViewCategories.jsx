import { useState } from "react";

export default function ViewCategories() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { _id: 1, name: "Mascara" },
    { _id: 2, name: "Lipliner" },
    { _id: 3, name: "Lipstick" },
    { _id: 4, name: "Serum" }
  ];

  const productsByCategory = {
    Mascara: [
      { _id: 101, name: "Volume Lash Waterproof", price: 1200, detail: "Smudge-proof and long-wearing formula for maximum volume." },
      { _id: 102, name: "Length & Define Mascara", price: 950, detail: "Separates every lash for a natural, elongated look." },
      { _id: 103, name: "Fiber Lash Extensions", price: 1800, detail: "Contains tiny fibers to mimic the look of false lashes." }
    ],
    Lipliner: [
      { _id: 201, name: "Velvet Matte Lipliner", price: 850, detail: "Creamy texture that prevents lipstick from bleeding." },
      { _id: 202, name: "Precision Nude Liner", price: 700, detail: "A sharp point for the perfect overlined lip effect." },
      { _id: 203, name: "Stay-All-Day Rosewood", price: 1100, detail: "Highly pigmented and water-resistant for 12-hour wear." }
    ],
    Lipstick: [
      { _id: 301, name: "Ruby Red Classic Matte", price: 1500, detail: "The ultimate bold red with a comfortable matte finish." },
      { _id: 302, name: "Hydrating Satin Pink", price: 1350, detail: "Infused with Vitamin E and Jojoba oil for soft lips." },
      { _id: 303, name: "Ultra Glossy Liquid Lip", price: 1600, detail: "High-shine finish without the sticky feeling." },
      { _id: 304, name: "Barely There Nude", price: 1400, detail: "A lightweight formula for an effortless everyday look." }
    ],
    Serum: [
      { _id: 401, name: "Glow Vitamin C Serum", price: 2999, detail: "Brightens dark spots and evens out skin tone." },
      { _id: 402, name: "Hyaluronic Acid Booster", price: 2500, detail: "Deeply hydrates and plumps the skin instantly." },
      { _id: 403, name: "Retinol Night Repair", price: 3500, detail: "Advanced formula to reduce fine lines while you sleep." },
      { _id: 404, name: "Niacinamide Pore Refiner", price: 2200, detail: "Minimizes the appearance of pores and controls oil." }
    ]
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        <h1 className="text-4xl font-semibold text-pink-900 mb-8">
          Shop Beauty Essentials
        </h1>

        <div className="mb-12 max-w-xs">
          <label htmlFor="category-select" className="block text-pink-900 font-medium mb-2">
            Choose a product type:
          </label>
          <div className="relative">
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-4 bg-white border-2 border-pink-200 text-pink-900 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 appearance-none cursor-pointer"
            >
              <option value="">-- Select Product --</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-pink-900">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>
        </div>

        <hr className="border-pink-200 mb-12" />

        {selectedCategory ? (
          <div className="space-y-10">
            <h2 className="text-3xl font-semibold text-pink-900 uppercase tracking-wide">
              {selectedCategory}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {productsByCategory[selectedCategory].map((product) => (
                <div
                  key={product._id}
                  className="bg-white border border-pink-100 rounded-[2rem] shadow-sm p-8 hover:shadow-md hover:bg-pink-100 transition-all duration-300 group"
                >
                  <h3 className="text-xl font-semibold text-pink-900 mb-4 group-hover:text-pink-800">
                    {product.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-pink-700 font-bold text-lg">
                      Rs. {product.price}
                    </p>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="bg-pink-200 text-pink-900 px-4 py-2 rounded-xl text-sm font-medium hover:bg-pink-900 hover:text-white transition-all"
                    >
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 text-pink-400 border-2 border-dashed border-pink-200 rounded-[3rem]">
            <p className="text-xl italic">Please select a category above to browse our collection.</p>
          </div>
        )}

        {selectedProduct && (
          <div className="fixed inset-0 bg-pink-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-300">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 text-pink-300 hover:text-pink-900 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <span className="text-pink-500 font-bold uppercase tracking-widest text-xs mb-2 block">Product Details</span>
              <h2 className="text-3xl font-bold text-pink-900 mb-4">{selectedProduct.name}</h2>
              <p className="text-pink-700 text-lg mb-6 leading-relaxed">
                {selectedProduct.detail}
              </p>
              
              <div className="flex items-center justify-between border-t border-pink-100 pt-6">
                <div>
                  <p className="text-pink-400 text-sm">Price</p>
                  <p className="text-2xl font-bold text-pink-900">Rs. {selectedProduct.price}</p>
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="bg-pink-600 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-pink-700 shadow-lg shadow-pink-200 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}