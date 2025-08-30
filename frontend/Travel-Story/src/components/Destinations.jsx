import React, { useState } from "react";
import destinations from "../data/destinations";  // ✅ import from data folder

const Destinations = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="destinations" className="px-6 py-16 bg-gradient-to-r from-blue-50 to-indigo-100">
      <h3 className="text-3xl font-semibold mb-8 text-gray-800">Popular Destinations</h3>
      
      {/* Cards */}
      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
        {destinations.map((dest, i) => (
          <div
            key={i}
            onClick={() => setSelected(dest)}
            className="min-w-[260px] bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            <img src={dest.img} alt={dest.name} className="w-full h-48 object-cover rounded-t-2xl" />
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-800">{dest.name}</h4>
              <p className="text-sm text-gray-500">From ${dest.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-6 relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>
            <img src={selected.img} alt={selected.name} className="w-full h-56 object-cover rounded-xl mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{selected.name}</h2>
            <p className="text-gray-600 mb-4">{selected.desc}</p>
            <p className="text-lg font-semibold mb-4">Price: ${selected.price}</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold w-full">
              Pay Now
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Destinations;
