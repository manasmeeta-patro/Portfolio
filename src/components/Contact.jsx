import { Github, Linkedin, Mail } from "lucide-react";
export default function Contact() {
  return (
    <section id="contact" className="py-20 px-10 bg-gray-100 dark:bg-gray-900 text-center">
  <h2 className="text-3xl font-bold mb-6 dark:text-white">Contact</h2>
  <p className="text-gray-700 mb-6 dark:text-gray-200">Let’s connect! Reach me on:</p>

  <div className="flex justify-center gap-6">
    <a 
      href="mailto:manasmitapatro20jan@gmail.com" 
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
    >
      <Mail size={20} /> Email
    </a>
    <a 
      href="https://github.com/manasmeeta-patro" 
      target="_blank" 
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      <Github size={20} /> GitHub
    </a>
    <a 
      href="https://linkedin.com/in/patro-manasmita" 
      target="_blank" 
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
    >
      <Linkedin size={20} /> LinkedIn
    </a>
  </div>
</section>

  );
}