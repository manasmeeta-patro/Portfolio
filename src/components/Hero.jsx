import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 dark:from-gray-800 dark:via-gray-900 dark:to-black text-white text-center px-6 transition-colors duration-500">
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
        Hi, I’m{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-400 animate-pulse">
          Manasmeeta Patro
        </span>
      </h1>

      <p className="mt-4 text-2xl md:text-3xl font-semibold text-yellow-200">
        <Typewriter
          words={["Frontend Developer 💻", "React Enthusiast ⚛️", "UI/UX Designer 🎨", "Problem Solver 🚀"]}
          loop={0}
          cursor
          cursorStyle="|"
          typeSpeed={80}
          deleteSpeed={60}
          delaySpeed={1500}
        />
      </p>

      <p className="mt-6 text-lg md:text-xl text-gray-100 dark:text-gray-300 max-w-2xl">
        I build modern, responsive & user-friendly web apps using{" "}
        <span className="font-semibold">React, Tailwind & Material UI</span>.
      </p>

      <div className="mt-10 flex flex-wrap gap-6 justify-center">
        <Link
          to="projects"
          smooth={true}
          duration={800}
          className="cursor-pointer px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition transform hover:scale-105"
        >
          View My Work
        </Link>

        <Link
          to="contact"
          smooth={true}
          duration={800}
          className="cursor-pointer px-6 py-3 border-2 border-white rounded-lg hover:bg-white hover:text-purple-600 font-semibold transition transform hover:scale-105"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
}
