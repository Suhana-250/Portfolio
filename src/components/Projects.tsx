"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    title: "Meals-Share",
    tech: ["TypeScript", "Tailwind CSS", "NextJS", "react-i18next"],
    date: "Dec 2025",
    description: "Implemented internationalization (i18n) enabling multi-language support. Developed dynamic, responsive UI components to ensure consistent user experience.",
    github: "https://github.com/Suhana-250/Meals-Share",
    link: ""
  },
  {
    title: "LLMQuery",
    tech: ["Python", "LangChain", "FAISS", "Streamlit", "OpenAI API"],
    date: "Aug 2025",
    description: "Developed a document query system for PDFs, policies & emails. Achieved 93% user satisfaction rate with response time under 2s on CPU.",
    github: "https://github.com/Suhana-250/LLM-Query",
    link: ""
  },
  {
    title: "CineMatch",
    tech: ["Python", "Streamlit", "Pandas", "Scikit-learn", "TMDb API"],
    date: "Jan 2025",
    description: "Engineered a content-based movie recommendation system using TF-IDF and cosine similarity. Integrated TMDb API for live search and poster rendering.",
    github: "https://github.com/Suhana-250/CineMatch",
    link: ""
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-[#0d0d0d]">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit">Selected Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-pink-500 to-red-500 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl p-6 flex flex-col h-full hover:border-purple-500/50 transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <div className="flex space-x-3">
                  {project.github && (
                    <Link href={project.github} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                      <FaGithub className="h-5 w-5" />
                    </Link>
                  )}
                  {project.link && (
                    <Link href={project.link} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </Link>
                  )}
                </div>
              </div>
              
              <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-2 py-1 text-xs font-medium rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {tech}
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
