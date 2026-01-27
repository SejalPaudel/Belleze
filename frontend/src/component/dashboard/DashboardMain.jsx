// import React from "react";
// import { Link } from "react-router-dom";

// const ProductCard = ({name, description, price, imageUrl}) => {
//   return(
//     <div className="min-w-[260px] bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 snap-start">
//       <img src={imageUrl}
//       alt={name}
//       className="h-56 w-full object-cover rounded-t-2xl" />

//       <div className="p-5 text-center space-y-2">
//         <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-800">
//           {name}
//         </h3>
//         <p className="text-xs text-gray-500 line-clamp-2">
//           {description}
//         </p>
//         <p className="text-pink-600 font-semibold text-lg">
//           ${price}
//         </p>
//       </div>

//     </div>
//   )
// }

// const CategoryCard = ({name}) => {
//   const displayName = name || "Mascara";
//   return(
//     <div className="min-w-[220px] bg-gradient-to-br from-pink-50 to-white
//       rounded-2xl p-6 shadow-sm hover:shadow-lg
//       transition-all snap-start border border-pink-100
//       text-center">
//         <h3 className="text-lg font-light text-gray-900">
//           {displayName}
//         </h3>
//       <button className="mt-4 text-sm font-medium text-pink-600">
//         Explore →
//       </button>

//     </div>
//   )
// }


// const DashboardMain= ({ products, categories, recommended}) => {
//   return (
//    <>
//       {/* Best Sellers */}
//       <section className="pt-20">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-3xl font-light text-gray-900">
//             Best Sellers
//           </h2>
//           <Link
//             to="/best-sellers"
//             className="text-pink-600 font-medium hover:underline"
//           >
//             See All →
//           </Link>
//         </div>

//         <div className="
//           flex gap-6 overflow-x-auto pb-6
//           scroll-smooth snap-x snap-mandatory
//           scrollbar-hide
//         ">
//           {products && products.map((p) => (
//             <ProductCard
//               key={p.id}
//               name={p.name}
//               description={p.description}
//               price={p.price}
//               imageUrl={p.imageUrl}
//             />
//           ))}
//         </div>
//       </section>

//       {recommended?.length > 0 && (
//         <section className="pt-20">
//           <h2 className="text-3xl font-light text-gray-900 mb-4">
//             Recommended for You
//           </h2>

//           <p className="text-sm text-gray-500 mb-6">
//             Based on your skin quiz
//           </p>

//           <div className="
//             flex gap-6 overflow-x-auto pb-6
//             scroll-smooth snap-x snap-mandatory
//             scrollbar-hide">
//               {recommended && recommended.map((p) => (
//                 <ProductCard
//                   key={p.id}
//                   name={p.name}
//                   description={p.description}
//                   price={p.price}
//                   imageUrl={p.imageUrl || "/placeholder.png"}
//                />
//               ))}
//           </div>
//         </section>
//       )}

//       {/* Categories */}
//       <section className="pt-20">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-3xl font-light text-gray-900">
//             Shop by Category
//           </h2>
//           <Link
//             to="/categories"
//             className="text-pink-600 font-medium hover:underline"
//           >
//             See All →
//           </Link>
//         </div>

//         <div className="
//           flex gap-6 overflow-x-auto pb-6
//           scroll-smooth snap-x snap-mandatory
//           scrollbar-hide
//         ">
//           {categories && categories.map((cat, index) => (
//             <CategoryCard key={index} name={cat?.name} />
//           ))}
//         </div>
//       </section>
//     </>
//   );
// };

// export default DashboardMain;

import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import CategoryCard from "./CategoryCard";
import { FaExchangeAlt, FaShieldAlt, FaTruck } from "react-icons/fa";

const DashboardMain = ({
  products,
  categories,
  filteredProducts,
  handleAddToCart,
  handleAddToWishlist,
  onCategoryClick,
}) => {
  return (
    <>
      {/* Featured Section */}
      <section className="pt-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center md:justify-start">
          <img
            src="/src/assets/dash2.png"
            alt="Featured"
            className="w-full max-w-sm h-auto object-cover rounded-xl shadow-md"
          />
        </div>
        <div className="space-y-5 md:pl-6">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">
            Premium Skincare Collection
          </h2>
          <p className="text-gray-600 max-w-md">
            Explore our curated range of skincare essentials that nourish,
            protect, and enhance your natural beauty.
          </p>
          <Link
            to="/viewcategories"
            className="inline-block px-6 py-3 border border-gray-500 text-gray-800 font-medium rounded-md hover:bg-gray-900 hover:text-white shadow-sm hover:shadow-lg transition"
          >
            Shop Now →
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="pt-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-light text-gray-900">Best Sellers</h2>
          <Link
            to="/best-sellers"
            className="text-pink-600 font-medium hover:underline"
          >
            See All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.product_id}
              name={p.name}
              description={p.description}
              price={p.price}
              imageUrl={p.thumbnail}
              onAddToCart={() => handleAddToCart(p.product_id)}
              onAddToWishlist={() => handleAddToWishlist(p.product_id)}
              className="transition-transform duration-300 hover:scale-105 hover:shadow-lg rounded-xl"
            />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="pt-16">
        <img
          src="/src/assets/Bellezebanner.png"
          alt="Full Width Promo"
          className="w-full h-auto object-cover rounded-xl shadow-md"
        />
      </section>

      {/* Categories */}
      <section className="pt-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-light text-gray-900">Shop by Category</h2>
          <Link
            to="/viewcategories"
            className="text-pink-600 font-medium hover:underline"
          >
            See All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard
              key={i}
              name={cat.category}
              onClick={() => onCategoryClick(cat.category)}
              className="transition-transform duration-300 hover:scale-105 hover:shadow-md rounded-xl"
            />
          ))}
        </div>
      </section>

      {/* Filtered Products by Category */}
      {filteredProducts.length > 0 && (
        <section className="pt-16">
          <h3 className="text-2xl font-light text-gray-900 mb-6">
            Products in Category
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.product_id}
                name={p.name}
                description={p.description}
                price={p.price}
                imageUrl={p.thumbnail}
                onAddToCart={() => handleAddToCart(p.product_id)}
                onAddToWishlist={() => handleAddToWishlist(p.product_id)}
                className="transition-transform duration-300 hover:scale-105 hover:shadow-lg rounded-xl"
              />
            ))}
          </div>
        </section>
      )}

      {/* UX Info Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-white to-pink-50 rounded-xl shadow-inner">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-10">
            Shopping Made Simple & Secure
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all border border-gray-200">
              <div className="flex justify-center mb-4 text-3xl text-pink-500">
                <FaTruck />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Pay After Delivery
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Pay only once your order arrives at your doorstep
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all border border-gray-200">
              <div className="flex justify-center mb-4 text-3xl text-pink-500">
                <FaShieldAlt />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Safe & Confidential
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Your personal information stays protected with us
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all border border-gray-200">
              <div className="flex justify-center mb-4 text-3xl text-pink-500">
                <FaExchangeAlt />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Easy Replacement
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Quick and stress-free replacement on eligible products
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardMain;
