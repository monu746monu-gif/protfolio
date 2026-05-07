import React from "react";
import { motion } from "framer-motion";
import {
  FaJs, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws
} from "react-icons/fa";

import {
  SiTypescript, SiMongodb, SiPostgresql, SiGraphql,
  SiNextdotjs, SiRedis, SiCplusplus
} from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "C++", icon: <SiCplusplus className="text-blue-400" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-300" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
  { name: "GraphQL", icon: <SiGraphql className="text-pink-500" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
  { name: "Docker", icon: <FaDocker className="text-blue-400" /> },
  { name: "AWS", icon: <FaAws className="text-yellow-500" /> },
  { name: "Redis", icon: <SiRedis className="text-red-500" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
];

const Skills = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white px-6">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mb-4 text-center"
      >
        Skills
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 mb-10 text-center"
      >
        Tools & technologies I work with
      </motion.p>

      {/* First scrolling line */}
      <div className="w-full overflow-hidden mb-6">
        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-2 rounded-full
              bg-white/10 backdrop-blur-md border border-white/20
              text-gray-300 hover:text-white transition-all duration-300
              hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <span className="text-lg">{skill.icon}</span>
              <span className="text-sm">{skill.name}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Second scrolling line (reverse direction) */}
      <div className="w-full overflow-hidden">
        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-2 rounded-full
              bg-white/10 backdrop-blur-md border border-white/20
              text-gray-300 hover:text-white transition-all duration-300
              hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <span className="text-lg">{skill.icon}</span>
              <span className="text-sm">{skill.name}</span>
            </div>
          ))}
        </motion.div>
      </div>

    </div>
  );
};

export default Skills;