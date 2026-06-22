"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Associate Software Engineer Trainee",
    company: "Recruit CRM",
    date: "Jan 2026 - Present",
    description: [
      "Developed 70+ responsive landing pages using Next.js and TypeScript, implemented on headless CMS.",
      "Implemented Incremental Static Regeneration and built dynamic pages such as Integration Partner page.",
      "Integrated APIs to enhance performance and scalability, enabled multi-language support using react-i18next."
    ]
  },
  {
    title: "Associate Software Engineer Intern",
    company: "Recruit CRM",
    date: "Oct 2025 - Jan 2026",
    description: [
      "Worked on staging and production WordPress environments, utilized advanced customized CSS and JavaScript to develop interactive design elements, reducing bounce rate by 30%.",
      "Utilized WordPress features including Custom Post Type (CPT), Advanced Custom Fields (ACF) and Gravity Forms for dynamic content management."
    ]
  },
  {
    title: "AI Engineering Trainee",
    company: "Programming Pathshala",
    date: "Jun 2025 - Aug 2025",
    description: [
      "Developed and deployed an LLM-powered query engine that processed 200+ documents and handled 1,000+ natural language queries.",
      "Achieved an average response time < 2 seconds on CPU-only systems, improving latency by 35%."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit">Experience</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
        </motion.div>

        <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[8.5px] top-1.5 ring-4 ring-[#0a0a0a]"></div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-xl md:text-2xl font-semibold text-white">{exp.title}</h3>
                <span className="text-sm font-medium text-purple-400 mt-1 md:mt-0">{exp.date}</span>
              </div>
              <h4 className="text-lg text-gray-400 mb-4 font-outfit">{exp.company}</h4>
              <ul className="space-y-2 text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 mt-1.5 text-purple-500 text-xs">▹</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
