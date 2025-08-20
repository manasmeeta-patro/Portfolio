import { Code2, Globe, Layout, Palette, BookOpen } from "lucide-react"; // icons

export default function Projects() {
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
      link: "https://github.com/manasmeeta-patro/Portfolio.git",
    },
    {
      title: "Color Pallate",
      desc: "Collection of reusable color palette gradient code in hex components designed with Tailwind CSS.",
      tech: ["Tailwind", "Storybook", "Vite"],
      icon: <Palette size={28} />,
      link: "https://github.com/manasmeeta-patro/mini-project-.git",
    },
    {
      title: "Recipe Book",
      desc: "A recipe management web app where users can browse, search, and save favorite recipes.",
      tech: ["React", "Tailwind", "LocalStorage"],
      icon: <BookOpen size={28} />,
      link: "https://your-recipe-book-link.com", // replace with your deployed link
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
    >
      <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800 dark:text-yellow-400">
        🚀 My Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((p, index) => (
          <div
            key={index}
            className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md dark:shadow-gray-700 border border-gray-200 dark:border-gray-700 p-6 
                       hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Icon */}
            <div className="text-blue-600 dark:text-yellow-400 mb-4 group-hover:scale-110 transition">
              {p.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-yellow-300">
              {p.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 mt-3">{p.desc}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              {p.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-blue-50 dark:bg-gray-700 text-blue-700 dark:text-yellow-300 font-medium"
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
              className="mt-6 inline-block px-5 py-2 rounded-lg bg-blue-600 dark:bg-yellow-400 text-white dark:text-gray-900 font-semibold 
                         hover:bg-blue-500 dark:hover:bg-yellow-300 transition shadow-md"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

// Custom Check Icon
function CheckIcon() {
  return <Code2 size={28} />;
}
