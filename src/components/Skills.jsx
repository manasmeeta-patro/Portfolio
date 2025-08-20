// export default function Skills() {
// const skills = [
//   "React.js", "JavaScript (ES6+)","TypeScript", "Tailwind CSS", "Material UI",  "Redux", "HTML5", "CSS3", "RESTful APIs/ Axios", "Git / GitHub / GitLab",
//   "Responsive Design", "Node.js (Basics)", "Firebase / Supabase", "Netlify / Vercel Deployment",  "Agile / Scrum",  "UI/UX Design Principles"
// ];

//   return (
//     <section id="skills" className="py-20 px-10 bg-gray-100 text-center">
//       <h2 className="text-3xl font-bold mb-6">Skills</h2>
//       <div className="flex flex-wrap justify-center gap-4">
//         {skills.map((skill, index) => (
//           <span key={index} className="px-4 py-2 bg-white shadow-md rounded-lg text-gray-800 font-semibold">
//             {skill}
//           </span>
//         ))}
//       </div>
//     </section>
//   );
// }
export default function Skills() {
//  const skills = ["React.js","JavaScript","Tailwind CSS","Material UI","Redux","Git/GitHub","TypeScript","Node.js","Vite","Storybook","Figma"];
 const skills = [
  "React.js", "JavaScript (ES6+)","TypeScript", "Tailwind CSS", "Material UI",  "Redux", "HTML5", "CSS3", "RESTful APIs/ Axios", "Git / GitHub / GitLab",
  "Responsive Design", "Node.js (Basics)", "Netlify / Vercel Deployment",  "Agile / Scrum",  "UI/UX Design Principles"
];
  return (
    <section id="skills" className="py-20 px-10 text-center bg-gray-100 dark:bg-gray-800 transition-colors duration-500">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-yellow-400">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="px-4 py-2 bg-white dark:bg-gray-700 shadow-md dark:shadow-gray-600 rounded-lg text-gray-800 dark:text-yellow-200 font-semibold">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
