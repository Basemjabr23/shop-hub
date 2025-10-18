import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Welcome to <span className="text-teal-600">ShopHub</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover amazing products at unbeatable prices. Shop the latest trends
          and get exclusive deals!
        </p>
        <Link
          to="/products"
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all text-lg font-semibold inline-block shadow-lg hover:shadow-xl"
        >
          Shop Now 🛍️
        </Link>
      </div>
    </div>
  );
};

export default Home;
