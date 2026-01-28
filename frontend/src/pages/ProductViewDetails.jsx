import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import ViewReview from "./ViewReview";

export default function ProductViewDetails() {
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState("https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9");

  const stockCount = 15;

  // Mock Data for Reviews
  const reviews = [
    { id: 1, user: "Elena G.", rating: 5, date: "Oct 12, 2025", comment: "The glow is real! My skin feels so much more elastic after just one week.", avatar: "https://i.pravatar.cc/150?u=elena" },
    { id: 2, user: "Marcus V.", rating: 4, date: "Sept 28, 2025", comment: "Great texture, non-greasy. Just wish the bottle was a bit larger.", avatar: "https://i.pravatar.cc/150?u=marcus" },
    { id: 3, user: "Sophia R.", rating: 5, date: "Aug 15, 2025", comment: "Finally found a serum that doesn't irritate my sensitive skin. Highly recommend!", avatar: "https://i.pravatar.cc/150?u=sophia" },
  ];

  const otherProducts = [
    { id: 101, name: "Jade Face Roller", price: "$12.00", img: "https://images.unsplash.com/photo-1617155093730-a8bf47be792d" },
    { id: 102, name: "Silk Eye Mask", price: "$19.00", img: "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd" },
    { id: 103, name: "Cotton Pads (Eco)", price: "$8.00", img: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d" },
  ];

  const handleAddToCart = () => {
    // Navigation logic/Toast Trigger
    toast.success(`${quantity} Item(s) added to cart!`, {
      duration: 3000,
      position: 'bottom-right',
      style: {
        background: '#db2777',
        color: '#fff',
        borderRadius: '15px',
      },
    });
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 font-sans">
      <Toaster />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 1. MAIN PRODUCT SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 border border-pink-100">
          
          {/* LEFT – IMAGES */}
          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl bg-pink-50 aspect-square lg:aspect-auto lg:h-[600px]">
              <img src={mainImage} alt="Main" className="w-full h-full object-cover transition duration-500 hover:scale-105" />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {[
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
                "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
                "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19",
                "https://images.unsplash.com/photo-1556228852-6d35a585d566"
              ].map((img, i) => (
                <img key={i} src={img} onClick={() => setMainImage(img)} className={`w-24 h-24 rounded-2xl object-cover cursor-pointer border-2 transition ${mainImage === img ? "border-pink-600 shadow-md" : "border-transparent"}`} />
              ))}
            </div>
          </div>

          {/* RIGHT – DETAILS */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between">
              <span className="text-pink-600 font-bold tracking-tighter uppercase text-sm">Glow Series</span>
              <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold">● In Stock</span>
            </div>

            <h1 className="text-5xl font-bold text-pink-950 leading-tight">Glow Radiance <br/> Face Serum</h1>
            
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-extrabold text-pink-700">$29.99</span>
              <span className="text-pink-300 line-through text-xl">$39.99</span>
            </div>

            <p className="text-pink-900/80 text-lg leading-relaxed">
              Our signature serum uses micro-droplet technology to deliver Vitamin C and Hyaluronic acid deep into the skin's surface for instant radiance.
            </p>

            <div className="flex items-center gap-6 py-4">
              <div className="flex items-center border-2 border-pink-100 rounded-2xl bg-white p-1">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-pink-600 font-bold hover:bg-pink-50 rounded-xl">-</button>
                <span className="w-12 text-center font-bold text-pink-950">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(stockCount, quantity + 1))} className="w-10 h-10 flex items-center justify-center text-pink-600 font-bold hover:bg-pink-50 rounded-xl">+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-pink-600 text-white font-bold py-4 rounded-2xl hover:bg-pink-700 shadow-lg shadow-pink-200 transition-all transform active:scale-95"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* 2. OTHER PRODUCTS (Accessories) */}
        <div className="mt-24">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-pink-950">Essential Accessories</h2>
              <p className="text-pink-600">Perfect companions for your skincare routine</p>
            </div>
            <button className="text-pink-700 font-semibold hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {otherProducts.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-[2rem] border border-pink-50 hover:shadow-md transition">
                <img src={p.img} className="w-full h-48 object-cover rounded-2xl mb-4" />
                <h3 className="font-bold text-pink-900">{p.name}</h3>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-pink-600 font-bold">{p.price}</span>
                  <button className="text-pink-600 hover:scale-110 transition">＋ Add</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. REVIEWS SECTION */}
        <div className="mt-24 bg-white rounded-[3rem] p-10 shadow-sm border border-pink-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold text-pink-950 mb-2">Verified Reviews</h2>
              <div className="flex items-center gap-3">
                <div className="flex text-yellow-400 text-2xl">★★★★★</div>
                <span className="font-bold text-pink-900">4.9 / 5.0</span>
                <span className="text-pink-500 text-sm">(124 Total Reviews)</span>
              </div>
            </div>
            <button className="bg-pink-50 text-pink-700 px-6 py-3 rounded-xl font-bold hover:bg-pink-100 transition">
              Write a Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}