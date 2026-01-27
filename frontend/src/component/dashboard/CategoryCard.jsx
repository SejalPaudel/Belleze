import React from "react";

const CategoryCard = ({ name, onClick }) => {
  return (
    <div onClick={onClick}className="min-w-[220px] bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all snap-start border border-pink-100 text-center cursor-pointer">
      <h3 className="text-lg font-light text-gray-900">{name}</h3>
    </div>
  );
};

export default CategoryCard;
