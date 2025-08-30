import React from "react";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section
      className="relative h-screen w-full flex items-center justify-start"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content on left */}
      <div className="relative z-10 max-w-xl px-8 sm:px-16">
        <h2 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
          Explore the World 🌍
        </h2>
        <p className="text-xl sm:text-2xl text-gray-200 mb-8">
          Discover your next adventure with{" "}
          <span className="text-yellow-400 font-semibold">Travel Story ✈️</span>
        </p>
        <button className="bg-yellow-400 cursor-pointer hover:bg-yellow-500 text-black px-8 py-4 rounded-lg text-lg font-bold shadow-lg transition">
          Start Your Journey
        </button>
      </div>
    </section>
  );
};

export default Banner;
