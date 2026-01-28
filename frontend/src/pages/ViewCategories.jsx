import { useState, useEffect } from "react";
import {
  fetchCategories,
  fetchProducts,
  getProductDetailsApi
} from "../services/api";

const ViewCategories = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [productsByCategory, setProductsByCategory] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetchCategories();
        if (res.data.success) {
          // backend returns [{ category: "Mascara" }]
          const cats = res.data.data.map(c => c.category);
          setCategories(cats);
        }
      } catch (err) {
        console.error("Fetch categories error:", err);
      }
    };
    loadCategories();
  }, []);

  // ✅ Load products & group by category
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetchProducts();
        if (res.data.success) {
          const grouped = res.data.results.reduce((acc, product) => {
            if (!acc[product.category]) acc[product.category] = [];
            acc[product.category].push(product);
            return acc;
          }, {});
          setProductsByCategory(grouped);
        }
      } catch (err) {
        console.error("Fetch products error:", err);
      }
    };
    loadProducts();
  }, []);

  // ✅ Product details
  const handleDetails = async (id) => {
    try {
      setLoading(true);
      const res = await getProductDetailsApi(id);
      if (res.data.success) {
        setSelectedProduct(res.data.product);
      }
    } catch (err) {
      console.error("Product details error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-semibold text-pink-900 mb-8">
          Shop Beauty Essentials
        </h1>

        {/* Category dropdown */}
        <div className="mb-12 max-w-xs">
          <label className="block text-pink-900 font-medium mb-2">
            Choose a product type:
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-4 bg-white border-2 border-pink-200 rounded-2xl"
          >
            <option value="">-- Select Product --</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Products */}
        {selectedCategory && productsByCategory[selectedCategory] ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {productsByCategory[selectedCategory].map((product) => (
              <div
                key={product.product_id}
                className="bg-white rounded-2xl p-6 shadow hover:bg-pink-100"
              >
                <h3 className="font-semibold text-pink-900 mb-3">
                  {product.name}
                </h3>
                <p className="text-pink-700 font-bold">
                  Rs. {product.price}
                </p>
                <button
                  onClick={() => handleDetails(product.product_id)}
                  className="mt-4 bg-pink-200 px-4 py-2 rounded-xl hover:bg-pink-900 hover:text-white"
                >
                  Details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-pink-400 italic">
            Please select a category
          </p>
        )}

        {/* Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-xl"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold text-pink-900 mb-3">
                {selectedProduct.name}
              </h2>
              <p className="text-pink-700 mb-4">
                {selectedProduct.description}
              </p>
              <p className="text-xl font-bold">
                Rs. {selectedProduct.price}
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <p className="bg-white px-6 py-3 rounded-xl">Loading...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewCategories;
