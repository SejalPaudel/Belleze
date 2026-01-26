import React from "react";

const CategoryCard = ({ name }) => {
  return (
    <div className="min-w-[220px] bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all snap-start border border-pink-100 text-center">
      <h3 className="text-lg font-light text-gray-900">{name}</h3>
      <button className="mt-4 text-sm font-medium text-pink-600">Explore →</button>
    </div>
  );
};

export default CategoryCard;
