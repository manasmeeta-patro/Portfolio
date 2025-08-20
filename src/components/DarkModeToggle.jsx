import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`relative w-12 h-6 flex items-center p-1 rounded-full cursor-pointer transition-colors duration-500
        ${isDark ? "bg-gray-700" : "bg-yellow-300"}
      `}
    >
      {/* Knob */}
      <div
        className={`absolute w-5 h-5 rounded-full shadow-md transform duration-300
          ${isDark ? "translate-x-6 bg-gray-100" : "translate-x-0 bg-white"}
        `}
      />

      {/* Sun Icon */}
      <Sun className={`absolute left-0 w-4 h-4 text-yellow-500 pointer-events-none ${isDark ? "opacity-50" : "opacity-100"}`} />

      {/* Moon Icon */}
      <Moon className={`absolute right-0 w-4 h-4 text-gray-900 pointer-events-none ${isDark ? "opacity-100" : "opacity-50"}`} />
    </button>
  );
}
