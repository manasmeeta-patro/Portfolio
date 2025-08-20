// import React from "react";
// import Navbar from "./NavBar";
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons
import { Github, Linkedin, Mail } from "lucide-react";
import { Code2, Globe, Layout, Palette } from "lucide-react"; // icons




// // Navbar Component
// function Navbar() {
//   return (
//     <nav className="flex justify-between items-center p-5 shadow-md bg-white fixed top-0 left-0 w-full z-10">
//       <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
//       <ul className="flex space-x-6">
//         <li><a href="#about" className="hover:text-blue-500">About</a></li>
//         <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
//         <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
//         <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
//       </ul>
//     </nav>
//   );
// }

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




// Hero Section
function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center">
      <h1 className="text-5xl font-bold">Hi, I’m <span className="text-yellow-300">Your Name</span></h1>
      <p className="mt-4 text-xl">Frontend Developer | React.js | UI/UX Enthusiast</p>
      <a href="#projects" className="mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300">
        View My Work
      </a>
    </section>
  );
}

// About Section
function About() {
  return (
    <section id="about" className="py-20 px-10 text-center">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>
      <p className="max-w-2xl mx-auto text-gray-700">
        I am a passionate frontend developer with experience in building modern, responsive, 
        and scalable web applications using React.js, Tailwind CSS, and Material UI. 
        I love solving problems and crafting clean UI designs.
      </p>
    </section>
  );
}

// Skills Section
function Skills() {
  const skills = ["React.js", "JavaScript", "Tailwind CSS", "Material UI", "Redux", "Git/GitHub"];
  return (
    <section id="skills" className="py-20 px-10 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="px-4 py-2 bg-white shadow-md rounded-lg text-gray-800 font-semibold">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}


// Projects Section with Images


function Projects() {
  const projects = [
    {
      title: "Todo App",
      desc: "Task management app built with React & Tailwind, featuring CRUD operations.",
      tech: ["React", "Tailwind", "Vite"],
      icon: <CheckIcon />,
      link: "https://todo-web-app-by-smeeta.netlify.app/",

    },
    {
      title: "Dashboard",
      desc: "Interactive analytics dashboard with charts and dynamic theming.",
      tech: ["React", "Material UI", "Chart.js"],
      icon: <Layout size={28} />,
      link: "https://user-dashboard-jade-sigma.vercel.app/",
    },
    {
      title: "Portfolio",
      desc: "Personal portfolio showcasing projects and skills with responsive design.",
      tech: ["React", "Tailwind", "Netlify"],
      icon: <Globe size={28} />,
      link: "#",

    },
    {
      title: "UI Kit",
      desc: "Collection of reusable UI components designed with Tailwind CSS.",
      tech: ["Tailwind", "Storybook", "Vite"],
      icon: <Palette size={28} />,
      link: "https://todo-web-app-by-smeeta.netlify.app/",

    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-12 bg-gradient-to-r from-gray-50 to-gray-100"
    >
      <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800">
        🚀 My Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((p, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl shadow-md border border-gray-200 p-6 
                       hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Icon */}
            <div className="text-blue-600 mb-4 group-hover:scale-110 transition">
              {p.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600">
              {p.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mt-3">{p.desc}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              {p.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-blue-50 text-blue-700 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Link Button */}
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold 
                         hover:bg-blue-500 transition shadow-md"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function CheckIcon() {
  return <Code2 size={28} />;
}



function Contact() {
  return (
    <section id="contact" className="py-20 px-10 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <p className="text-gray-700 mb-6">Let’s connect! Reach me on:</p>

      <div className="flex justify-center gap-6">
        <a 
          href="https://mail.google.com/mail/?view=cm&fs=1&to=manasmitapatro20jan@gmail.com"  target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
        >
          <Mail size={20} /> Email
        </a>
        <a 
          href="https://github.com/manasmeeta-patro" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700"
        >
          <Github size={20} /> GitHub
        </a>
        <a 
          href="https://linkedin.com/in/patro-manasmita" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600"
        >
          <Linkedin size={20} /> LinkedIn
        </a>
      </div>
    </section>
  );
}


// Footer


function Footer() {
  return (
    <footer className="py-6 text-center bg-gray-900 text-white">
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/manasmeeta-patro" target="_blank" rel="noreferrer">
          <Github size={24} className="hover:text-gray-400" />
        </a>
        <a href="https://linkedin.com/in/patro-manasmita" target="_blank" rel="noreferrer">
          <Linkedin size={24} className="hover:text-gray-400" />
        </a>
        <a href="mailto:manasmitapatro20jan@gmail.com">
          <Mail size={24} className="hover:text-gray-400" />
        </a>
      </div>
      <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
    </footer>
  );
}


// Main App
export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
