import React from "react";

const Navbar = () => {
  const scrollToDestinations = () => {
    document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">Travel Story</h1>
      <ul className="flex gap-6 text-gray-700 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li onClick={scrollToDestinations} className="hover:text-blue-600 cursor-pointer">
          Destinations
        </li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
