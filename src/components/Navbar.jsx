import React from "react";
import logo from "../assets/WhatsApp Image 2026-03-05 at 10.36.56 AMlove.jpeg"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-15 py-2 bg-[#3E2723] text-white">

      {/* LEFT SIDE (Logo + Name) */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="LoveWithBrown"
          className="h-10 w-10 rounded-full object-cover"
        />
        <h1 className="text-xl font-semibold tracking-wide">
          LoveWithBrown
        </h1>
      </div>

      {/* RIGHT SIDE (Menu) */}
      <div className="flex gap-8 text-sm">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;