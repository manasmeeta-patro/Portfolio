import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-5 shadow-md bg-white fixed top-0 left-0 w-full z-10">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6">
        <li><a href="#about" className="hover:text-blue-500">About</a></li>
        <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
        <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
        <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
      </ul>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-blue-600"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-6 md:hidden">
          <li><a href="#about" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#skills" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Skills</a></li>
          <li><a href="#projects" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
