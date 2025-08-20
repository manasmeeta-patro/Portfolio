import { Github, Linkedin, Mail } from "lucide-react";
export default function Footer() {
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
      <p>© {new Date().getFullYear()} Manasmeeta Patro. All rights reserved.</p>
    </footer>
  );
}