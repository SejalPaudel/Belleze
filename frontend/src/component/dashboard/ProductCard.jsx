import React from "react";

const ProductCard = ({ name, description, price, imageUrl, onAddToCart, onAddToWishlist, onClick }) => {
    return (
        <div onClick={onClick} className="min-w-[260px] bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 snap-start">
            <img src={imageUrl || "/placeholder.png"} alt={name}
                className="h-56 w-full object-cover rounded-t-2xl"
            />
            <div className="p-5 text-center space-y-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-800">{name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{description}</p>
                <p className="text-pink-600 font-semibold text-lg">${price}</p>
                <div className="flex justify-center gap-4 mt-3">
                    <button
                        onClick={onAddToCart}
                        className="px-3 py-1 bg-pink-600 text-white rounded-md text-xs hover:bg-pink-700 transition">
                        Add to Cart
                    </button>
                    <button
                        onClick={onAddToWishlist}
                        className="px-3 py-1 border border-pink-600 text-pink-600 rounded-md text-xs hover:bg-pink-100 transition">
                        ❤️
                    </button>
                </div>
            </div>
        </div>
    );
};
export default ProductCard;
