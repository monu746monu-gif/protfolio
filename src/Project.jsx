import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Project One",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I will replace this later with real description.",
  },
  {
    title: "Project Two",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I will replace this later with real description.",
  },
  {
    title: "Project Three",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I will replace this later with real description.",
  },
  {
    title: "Project Four",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I will replace this later with real description.",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold"
      >
        Projects
      </motion.h1>

      <p className="text-gray-400 mt-2 mb-12">Work Profile</p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-[#111] rounded-xl overflow-hidden shadow-lg hover:scale-[1.03] transition-transform"
          >
            
            {/* Image Placeholder */}
            <div className="h-48 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 flex items-center justify-center">
              <span className="text-gray-400 text-sm">
                Add Project Image Here
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">
                {project.title}
              </h2>

              <p className="text-gray-400 text-sm leading-relaxed">
                {project.desc}
              </p>
            </div>

          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Projects;