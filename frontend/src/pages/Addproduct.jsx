import { useState, useEffect } from "react";
import axios from "axios";

const AddProduct = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    oldPrice: "",
    stock: "",
    images: "", 
    ingredients: "",
    howToUse: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    "Skincare",
    "Makeup",
    "Haircare",
    "Beauty & Cosmetics",
    "Fragrance",
  ];

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    const { name, description, price, stock, images } = formData;

    if (!name.trim() || !description.trim() || !price.trim() || !stock.trim() || !images.trim()) {
      setError("Please fill all required fields including image URL");
      return false;
    }

    if (Number(price) < 0 || Number(stock) < 0) {
      setError("Price and stock must be positive");
      return false;
    }

    return true;
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/product/getProducts"
      );
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    try {
      const payload = {
        name: formData.name.trim(),
        category: formData.category.trim() ===""? "Beauty & Cosmetics":formData.category,
        description: formData.description.trim(),
        price: Number(formData.price),
        oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
        stock: Number(formData.stock),
        ingredients: formData.ingredients,
        howToUse: formData.howToUse,

        images: formData.images
          .split(",")
          .map((url) => url.trim())
          .filter(Boolean),
      };

      console.log("Payload sent:", payload);

      const res = await axios.post(
        "http://localhost:5000/api/product/addproduct",
        payload
      );

      setSuccess(res.data.message);
      setError("");

      setFormData({
        name: "",
        category: "",
        description: "",
        price: "",
        oldPrice: "",
        stock: "",
        images: "",
        ingredients: "",
        howToUse: "",
      });

      fetchProducts();
    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setError(err.response.data.errors.join(", "));
      } else {
      setError(err.response?.data?.message || "Error adding product");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Add Beauty Product 🧴</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name *"
            value={formData.name}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="border rounded-lg p-3"
          >
            <option value="">Select Category *</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="price"
            placeholder="Price (₹) *"
            value={formData.price}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            name="oldPrice"
            placeholder="Old Price (optional)"
            value={formData.oldPrice}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity *"
            value={formData.stock}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="images"
            placeholder="Image URLs (comma separated) *"
            value={formData.images}
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />

          <textarea
            name="description"
            placeholder="Product Description *"
            value={formData.description}
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />

          <textarea
            name="ingredients"
            placeholder="Ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />

          <textarea
            name="howToUse"
            placeholder="How To Use"
            value={formData.howToUse}
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />
        </div>

        {error && <p className="text-red-500 mt-4">{error}</p>}
        {success && <p className="text-green-600 mt-4">{success}</p>}

        <button
          type="submit"
          className="mt-6 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg"
        >
          Add Product
        </button>
      </form>

      <h2 className="text-2xl font-semibold mb-4">Product List</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm p-4">
            <img
              src={p.images?.[0]}
              alt={p.name}
              className="h-40 w-full object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.category}</p>
            <p className="mt-1 font-medium">₹{p.price}</p>
            {p.oldPrice && (
              <p className="text-sm line-through text-gray-400">
                ₹{p.oldPrice}
              </p>
            )}
            <p className="text-sm text-gray-600">Stock: {p.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddProduct;