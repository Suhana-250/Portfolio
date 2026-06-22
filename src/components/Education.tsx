"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy } from "lucide-react";

const achievements = [
  "Second Runner-up, IIT Kanpur Hyperion Astronomy Challenge - recognized for advanced data analysis.",
  "Second Runner-up, IIM Kashipur SQL Workshop - demonstrated strong SQL querying and data handling.",
  "Scored 49/50 in Aarambh 2.0 Bootcamp (Power BI, SQL, Excel), awarded Letter of Recommendation.",
  "Solved 700+ coding problems (300+ on LeetCode) with a contest rating of 1509."
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-[#0d0d0d]">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                <GraduationCap className="h-8 w-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-outfit">Education</h2>
            </div>
            
            <div className="space-y-8 border-l border-gray-800 ml-4 pl-8 relative">
              <div className="relative">
                <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[38px] top-1.5"></div>
                <h3 className="text-xl font-bold text-white">B.Tech, Computer Science (Data Science)</h3>
                <h4 className="text-lg text-purple-400 mb-2">ABES Engineering College | AKTU</h4>
                <p className="text-gray-400 text-sm mb-1">Ghaziabad, Uttar Pradesh</p>
                <p className="text-gray-500 text-sm">Nov 2022 - Present</p>
              </div>
              
              <div className="relative">
                <div className="absolute w-3 h-3 bg-gray-600 rounded-full -left-[38px] top-1.5"></div>
                <h3 className="text-xl font-bold text-white">Class 12th (CBSE)</h3>
                <h4 className="text-lg text-gray-300 mb-2">S.D.R.R Public School</h4>
                <p className="text-gray-400 text-sm mb-1">Shamli, Uttar Pradesh</p>
                <div className="flex justify-between items-center text-sm">
                  <p className="text-gray-500">Apr 2021 - Mar 2022</p>
                  <span className="text-purple-400 font-medium">86.4%</span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute w-3 h-3 bg-gray-600 rounded-full -left-[38px] top-1.5"></div>
                <h3 className="text-xl font-bold text-white">Class 10th (CBSE)</h3>
                <h4 className="text-lg text-gray-300 mb-2">S.D.R.R Public School</h4>
                <p className="text-gray-400 text-sm mb-1">Shamli, Uttar Pradesh</p>
                <div className="flex justify-between items-center text-sm">
                  <p className="text-gray-500">Apr 2019 - Mar 2020</p>
                  <span className="text-purple-400 font-medium">86.8%</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-pink-500/10 rounded-lg text-pink-400">
                <Trophy className="h-8 w-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-outfit">Achievements</h2>
            </div>
            
            <ul className="space-y-6">
              {achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="glass p-5 rounded-xl border border-gray-800 flex gap-4"
                >
                  <span className="text-pink-500 text-xl font-black">·</span>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {achievement}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
