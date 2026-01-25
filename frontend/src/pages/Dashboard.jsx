import React, { useState, useEffect} from 'react'
import DashboardMain from '../component/dashboard/DashboardMain';
import { fetchProducts, fetchCategories } from "../services/api";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recommended, setRecommendation] =useState([]);

  const[loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const productRes = await fetchProducts();
        const categoryRes = await fetchCategories();
        
        const fetchedProducts = productRes.data.results || [];
        const fetchedCategories = categoryRes.data.results || [];

        setProducts(fetchedProducts);
        setCategories(fetchedCategories);

        // Example recommended: first 3 products
        setRecommendation(fetchedProducts.slice(0, 3));
      } catch (error) {
        console.error("API Error:", error.message);
      }finally{
        setLoading(false);
      }
    };

  loadData();
}, []);

  return (
    <div className="w-full bg-pink-50 px-8 py-16">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-wide text-gray-600">
            Unleash Your Natural Beauty
          </p>

          <h1 className="text-4xl font-light text-gray-900 leading-snug">
            It's Your Day <br /> To Shine
          </h1>

          <p className="text-gray-600 max-w-md">
            Discover our premium collection of makeup  and skincare products designed to make you feel confident and beautiful every day.
          </p>

          <button className="flex items-center gap-2 border border-gray-500 px-6 py-2 text-sm text-gray-800 hover:bg-gray-900 hover:text-white transition">
            Discover More
            <span>→</span>
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/src/assets/dashpic.jpg"
            alt="Skincare Hero"
            className="w-full max-w-md h-auto object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* Featured Products / Secondary Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 pt-20 items-center">
        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src="/src/assets/dash2.png"
            alt="Featured Product"
            className="w-full max-w-sm h-auto object-cover rounded-xl shadow-md"
          />
        </div>

        {/* Right Text */}
        <div className="space-y-5 md:pl-10">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">
            Premium Skincare Collection
          </h2>
          <p className="text-gray-600 max-w-md">
            Explore our carefully curated range of skincare essentials. Each product is designed to nourish, protect, and enhance your natural beauty.
          </p>
          <button className="flex items-center gap-2 border border-gray-500 px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-900 hover:text-white transition rounded-md">
            Shop Now
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      <div className='max-w-7xl mx-auto'>
        {loading ? <p>Loading...</p> : <DashboardMain products={products} categories={categories} recommended={recommended} />}  
      </div>
    </div>
  )
}

export default Dashboard
