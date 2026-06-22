"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "SQL", "C"]
  },
  {
    name: "Frontend",
    skills: ["ReactJS", "NextJS", "Tailwind CSS", "CSS", "Bootstrap"]
  },
  {
    name: "Libraries",
    skills: ["react-i18next", "Shadcn UI"]
  },
  {
    name: "Data & ML",
    skills: ["Pandas", "NumPy", "Scikit-learn", "NLP", "Excel"]
  },
  {
    name: "Tools",
    skills: ["Git", "Power BI", "Streamlit", "Jupyter", "VS Code"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit">Skills & Expertise</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass p-6 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center mr-3 text-sm">
                  0{index + 1}
                </span>
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-[#1a1a1a] text-gray-300 border border-gray-800 hover:text-white hover:border-gray-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
