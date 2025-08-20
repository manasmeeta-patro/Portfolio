import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-5 shadow-md bg-white dark:bg-gray-900 fixed top-0 left-0 w-full z-10 transition-colors duration-300">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600 dark:text-yellow-400">Portfolio
    </h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6 text-gray-800 dark:text-gray-200 items-center">
        {["about", "skills", "projects", "contact"].map((section) => (
          <li key={section}>
            <Link
              to={section}
              smooth={true}
              duration={500}
              className="hover:text-blue-500 dark:hover:text-yellow-400 cursor-pointer"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          </li>
        ))}

        {/* Desktop Dark Mode Toggle */}
        <li>
          <DarkModeToggle />
        </li>
      </ul>

      {/* Mobile Menu & Toggle */}
      <div className="flex items-center md:hidden space-x-4">
        <DarkModeToggle />
        <button
          className="text-blue-600 dark:text-yellow-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-center space-y-4 py-6 md:hidden text-gray-800 dark:text-gray-200 transition-colors duration-300">
          {["about", "skills", "projects", "contact"].map((section) => (
            <li key={section}>
              <Link
                to={section}
                smooth={true}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-500 dark:hover:text-yellow-400 cursor-pointer"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
