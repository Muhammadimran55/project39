"use client";
import React from "react";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: "PKR 350,000",
    img: "/iphone.jpeg", // apni image public folder me daalna
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: "PKR 280,000",
    img: "/sumsung.jpeg",
  },
  {
    id: 3,
    name: "OnePlus 8",
    price: "PKR 180,000",
    img: "/oneplus.jpeg",
  },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-100 via-indigo-50 to-white px-6 py-12">
      <h1 className="text-5xl font-extrabold text-center text-indigo-800 mb-12 drop-shadow">
        Mobile Store
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-xl border border-indigo-200 p-6 flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-64 object-contain rounded-lg mb-6"
            />
            <h2 className="text-2xl font-bold text-indigo-900 mb-2">{product.name}</h2>
            <p className="text-gray-700 text-lg mb-4">{product.price}</p>
            <button className="bg-indigo-700 text-white px-6 py-2 rounded-lg hover:bg-indigo-900 transition">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
