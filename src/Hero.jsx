import React from "react";
import { motion } from "framer-motion";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  {
    icon: <FaGithub />,
    link: "https://github.com/",
    label: "GitHub",
    color: "group-hover:text-white",
  },
  {
    icon: <FaLinkedin />,
    link: "https://linkedin.com/",
    label: "LinkedIn",
    color: "group-hover:text-blue-500",
  },
  {
    icon: <FaTwitter />,
    link: "https://twitter.com/",
    label: "Twitter",
    color: "group-hover:text-sky-400",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <div className="h-screen flex items-center justify-center text-white px-6">
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center text-center gap-6"
      >

        {/* Status Badge */}
        <motion.div
          variants={item}
          whileHover={{ scale: 1.08 }}
          className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75 animate-ping"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          </div>

          <p className="text-sm text-gray-200 font-medium">
            Open for opportunities
          </p>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          whileHover={{ scale: 1.05 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Monu Poonia
        </motion.h1>

        {/* Role */}
        <motion.h2
          variants={item}
          whileHover={{ scale: 1.05 }}
          className="text-xl md:text-3xl text-gray-300"
        >
          Full Stack Developer
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={item}
          whileHover={{ scale: 1.05 }}
          className="text-md md:text-xl text-gray-400 max-w-xl"
        >
          Building the web, one scalable product at a time.
        </motion.p>

        {/* ✅ Social Icons (NOW CENTERED) */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-6 mt-4"
        >
          {socials.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex flex-col items-center group"
              whileHover={{ scale: 1.2 }}
            >
              {/* Tooltip */}
              <div className="absolute -top-10 px-3 py-1 text-xs rounded-md bg-white text-black opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                {item.label}
              </div>

              {/* Icon */}
              <div
                className={`text-2xl text-gray-300 transition-all duration-300 ${item.color}`}
              >
                {item.icon}
              </div>
            </motion.a>
          ))}
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Hero;