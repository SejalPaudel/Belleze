import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import { updateCartQuantity } from "../services/api";

export default function Cart() {
  const navigate = useNavigate(); // 2. Initialize the navigate function

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const res = await fetchCart();
        setCartItems(res.data.cartItems);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      }
    }
    loadCart();
  }, []);

  const updateQty = async (id, change) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;

    const newQty = Math.max(1, item.quantity + change);

    try {
      await updateCartQuantity(item.productId, newQty);

      setCartItems((items) =>
        items.map((i) =>
          i.id === id ? { ...i, quantity: newQty } : i
       )
      );
    } catch (error) {
      console.error("Failed to update cart quantity:", error);
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen w-full bg-pink-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <h1 className="text-4xl font-semibold text-pink-900 mb-12 text-center">
          🛒 Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-pink-700 text-lg">Your cart is empty</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-8 bg-pink-100 p-8 rounded-[2.5rem] shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-40 h-40 object-cover rounded-3xl"
                  />

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h2 className="text-2xl font-semibold text-pink-900">
                        {item.name}
                      </h2>
                      <p className="text-pink-600 mt-2">Rs. {item.price}</p>
                    </div>

                    <div className="flex items-center gap-5 mt-4">
                      <span className="text-pink-900 font-medium">Quantity</span>
                      <div className="flex border-2 border-pink-300 rounded-2xl overflow-hidden">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="px-5 py-3 hover:bg-pink-200"
                        >
                          −
                        </button>
                        <span className="px-6 py-3 font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="px-5 py-3 hover:bg-pink-200"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 text-pink-800 font-semibold">
                      Subtotal: Rs. {item.price * item.quantity}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setCartItems(cartItems.filter((i) => i.id !== item.id))
                    }
                    className="ml-6 p-2 rounded-full hover:bg-pink-300 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-pink-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-pink-100 p-10 rounded-[2.5rem] shadow-lg h-fit">
              <h2 className="text-2xl font-semibold text-pink-900 mb-8">
                Order Summary
              </h2>

              <div className="flex justify-between text-pink-800 mb-4">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="flex justify-between text-pink-800 mb-4">
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <div className="border-t border-pink-300 my-6"></div>

              <div className="flex justify-between text-2xl font-bold text-pink-900 mb-8">
                <span>Total</span>
                <span>Rs. {totalPrice}</span>
              </div>

              {/* 3. Add the onClick handler here */}
              <button
                onClick={() => navigate("/shippingdetails")}
                className="w-full bg-pink-600 text-white py-4 rounded-2xl text-lg font-semibold hover:bg-pink-700 transition"
              >
                Proceed to Checkout
              </button>

              <p className="text-sm text-pink-700 mt-6 text-center">
                ✔ Secure Payment • ✔ Fast Delivery
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}