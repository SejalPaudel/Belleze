import { useState } from "react";

export default function ProductViewDetails() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen w-full bg-pink-50 overflow-y-auto">
      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* PRODUCT SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 bg-pink-100 rounded-[2.5rem] shadow-lg p-8 md:p-12">

          {/* LEFT – IMAGES */}
          <div className="space-y-5">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
              alt="Beauty Product"
              className="w-full h-[500px] object-cover rounded-3xl"
            />

            <div className="flex gap-4 overflow-x-auto pb-2">
              {[1, 2, 3, 4].map((item) => (
                <img
                  key={item}
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
                  alt="thumbnail"
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-pink-200 cursor-pointer hover:border-pink-500 transition flex-shrink-0"
                />
              ))}
            </div>
          </div>

          {/* RIGHT – DETAILS */}
          <div className="flex flex-col gap-7">
            <span className="text-sm uppercase tracking-widest text-pink-600">
              Beauty & Cosmetics
            </span>

            <h1 className="text-4xl font-semibold text-pink-900">
              Glow Radiance Face Serum
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 text-pink-500">
              ★★★★★
              <span className="text-sm text-pink-700">(124 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-pink-700">
                $29.99
              </span>
              <span className="line-through text-pink-400">$39.99</span>
            </div>

            {/* Description */}
            <p className="text-pink-800 leading-relaxed text-lg">
              Achieve soft, radiant, and hydrated skin with our luxurious face serum.
              Infused with gentle botanical extracts, it enhances glow, repairs
              skin texture, and keeps your skin fresh all day long.
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-5">
              <span className="font-medium text-pink-900">Quantity</span>
              <div className="flex border-2 border-pink-300 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-5 py-3 hover:bg-pink-200"
                >
                  −
                </button>
                <span className="px-6 py-3 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-5 py-3 hover:bg-pink-200"
                >
                  +
                </button>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-5 mt-6">
              <button className="flex-1 bg-pink-600 text-white py-4 rounded-2xl hover:bg-pink-700 transition">
                Add to Cart
              </button>

              <button className="px-5 py-4 border-2 border-pink-400 rounded-2xl hover:bg-pink-200 transition">
                ♥
              </button>
            </div>

            {/* EXTRA INFO */}
            <div className="text-sm text-pink-700 pt-5 border-t border-pink-300">
              ✔ Fast Delivery &nbsp;•&nbsp; ✔ Secure Payment &nbsp;•&nbsp; ✔ Trusted Brand
            </div>
          </div>
        </div>

        {/* EXTRA SCROLL CONTENT */}
        <div className="mt-20 space-y-8 max-w-5xl">
          <h2 className="text-3xl font-semibold text-pink-900">
            Product Details
          </h2>
          <p className="text-pink-800 text-lg leading-relaxed">
            This face serum is dermatologically tested and suitable for all skin types.
            Designed for daily use, it deeply nourishes, improves elasticity,
            and restores natural glow. For best results, apply twice daily
            after cleansing.
          </p>

          <h2 className="text-3xl font-semibold text-pink-900">
            Ingredients
          </h2>
          <p className="text-pink-800 text-lg">
            Aloe Vera, Vitamin C, Hyaluronic Acid, Rose Extract,
            Green Tea, Niacinamide.
          </p>

          <h2 className="text-3xl font-semibold text-pink-900">
            How to Use
          </h2>
          <p className="text-pink-800 text-lg">
            Apply 2–3 drops onto clean skin and gently massage in upward motions.
            Follow with moisturizer and sunscreen during the day.
          </p>
        </div>

      </div>
    </div>
  );
}
