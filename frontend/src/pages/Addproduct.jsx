import { useState, useEffect } from "react";
import { getAllProductsApi, addProductApi } from "../services/api";
import toast from "react-hot-toast";

const Addproduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    oldPrice: "",
    stock: "",
    images: [],
    ingredients: "",
    howToUse: "",
    thumbnail: null,
  });

  const categories = ["Skincare", "Makeup", "Haircare", "Beauty & Cosmetics", "Fragrance"];

  const fetchProducts = async () => {
    try {
      const res = await getAllProductsApi();
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "thumbnail") {
      setFormData({ ...formData, thumbnail: files[0] });

      if (files[0]) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(files[0]);
      } else {
        setPreview(null);
      }
    } else if (name === "images") {
      setFormData({ ...formData, images: Array.from(files) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Current Form Data:", formData);
    const { name, category, price, stock, description, thumbnail } = formData;
    if (!name || !category || !price || !stock || !description || !thumbnail) {
      toast.error("Please fill all required fields including thumbnail");
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "images") {
          Array.from(value).forEach((img) => data.append("images", img));
        } else if (key === "thumbnail") {
          data.append("thumbnail", value);
        } else {
          data.append(key, value);
        }
      });

      await addProductApi(data);
      toast.success("Product added successfully");

      setFormData({
        name: "",
        category: "",
        description: "",
        price: "",
        oldPrice: "",
        stock: "",
        images: [],
        ingredients: "",
        howToUse: "",
        thumbnail: null,
      });
      setPreview(null);

      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Add Product</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-10"
        encType="multipart/form-data"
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
            type="number"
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
            type="file"
            name="thumbnail"
            accept="image/*"
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />

          <input
            type="file"
            name="images"
            multiple
            accept="image/*"
            onChange={handleChange}
            className="border rounded-lg p-3 md:col-span-2"
          />

          {preview && (
            <img
              src={preview}
              alt="Thumbnail Preview"
              className="h-40 w-full object-cover rounded-lg md:col-span-2"
            />
          )}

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

        <button
          type="submit"
          disabled={loading}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>

      <h2 className="text-2xl font-semibold mb-4">Product List</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm p-4">
            {p.thumbnail && (
              <img
                src={`${import.meta.env.VITE_API_BASE_URL}${p.thumbnail}`}
                alt={p.name}
                className="h-40 w-full object-cover rounded-lg mb-4"
              />
            )}
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.category}</p>
            <p className="mt-1 font-medium">₹{p.price}</p>
            {p.oldPrice && (
              <p className="text-sm line-through text-gray-400">
                ₹{p.oldPrice}
              </p>
            )}
            <p className="text-sm text-gray-600">Stock: {p.stock}</p>
            <p className="text-sm text-gray-600">Description: {p.description}</p>
            {p.ingredients && <p className="text-sm text-gray-600">Ingredients: {p.ingredients}</p>}
            {p.howToUse && <p className="text-sm text-gray-600">How To Use: {p.howToUse}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Addproduct;