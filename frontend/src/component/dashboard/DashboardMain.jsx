import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({name, description, price, imageUrl}) => {
  return(
    <div className="min-w-[260px] bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 snap-start">
      <img src={imageUrl}
      alt={name}
      className="h-56 w-full object-cover rounded-t-2xl" />

      <div className="p-5 text-center space-y-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-800">
          {name}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2">
          {description}
        </p>
        <p className="text-pink-600 font-semibold text-lg">
          ${price}
        </p>
      </div>

    </div>
  )
}

const CategoryCard = ({name}) => {
  const displayName = name || "Mascara";
  return(
    <div className="min-w-[220px] bg-gradient-to-br from-pink-50 to-white
      rounded-2xl p-6 shadow-sm hover:shadow-lg
      transition-all snap-start border border-pink-100
      text-center">
        <h3 className="text-lg font-light text-gray-900">
          {displayName}
        </h3>
      <button className="mt-4 text-sm font-medium text-pink-600">
        Explore →
      </button>

    </div>
  )
}


const DashboardMain= ({ products, categories, recommended}) => {
  return (
   <>
      {/* Best Sellers */}
      <section className="pt-20">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-light text-gray-900">
            Best Sellers
          </h2>
          <Link
            to="/best-sellers"
            className="text-pink-600 font-medium hover:underline"
          >
            See All →
          </Link>
        </div>

        <div className="
          flex gap-6 overflow-x-auto pb-6
          scroll-smooth snap-x snap-mandatory
          scrollbar-hide
        ">
          {products && products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              description={p.description}
              price={p.price}
              imageUrl={p.imageUrl}
            />
          ))}
        </div>
      </section>

      {recommended?.length > 0 && (
        <section className="pt-20">
          <h2 className="text-3xl font-light text-gray-900 mb-4">
            Recommended for You
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Based on your skin quiz
          </p>

          <div className="
            flex gap-6 overflow-x-auto pb-6
            scroll-smooth snap-x snap-mandatory
            scrollbar-hide">
              {recommended && recommended.map((p) => (
                <ProductCard
                  key={p.id}
                  name={p.name}
                  description={p.description}
                  price={p.price}
                  imageUrl={p.imageUrl || "/placeholder.png"}
               />
              ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="pt-20">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-light text-gray-900">
            Shop by Category
          </h2>
          <Link
            to="/categories"
            className="text-pink-600 font-medium hover:underline"
          >
            See All →
          </Link>
        </div>

        <div className="
          flex gap-6 overflow-x-auto pb-6
          scroll-smooth snap-x snap-mandatory
          scrollbar-hide
        ">
          {categories && categories.map((cat, index) => (
            <CategoryCard key={index} name={cat?.name} />
          ))}
        </div>
      </section>
    </>
  );
};

export default DashboardMain;

