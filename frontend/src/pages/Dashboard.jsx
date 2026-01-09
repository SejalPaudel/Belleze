import React from 'react'

const Dashboard = () => {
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

        <div className="flex items-end justify-center gap-6">
          <img
            src="/src/assets/dashpic.jpg"
            alt="Product 1"
            className="h-auto object-contain rounded-lg mix-blend-multiply"
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
