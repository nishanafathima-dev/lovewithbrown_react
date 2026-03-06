import React from "react";
import './App.css'
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
// import Products from "./pages/Products";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

function App() {
  return (
    <div className="bg-[#FDF6F0] min-h-screen">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </div>
  );
}

export default App;