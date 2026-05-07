import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Frontend Engineering Intern",
    company: "Epsilon",
    duration: "2 months",
    role: "Intern",
    description:
      "During my internship at Epsilon, I worked as a Frontend Engineering Intern where I contributed to building and improving responsive web interfaces for internal and customer-facing applications.",
    points: [
      "Developed reusable UI components using React.js",
      "Improved responsiveness and cross-browser compatibility",
      "Integrated REST APIs into frontend",
      "Optimized UI performance",
      "Participated in code reviews",
    ],
  },
  {
    title: "Freelance Frontend Developer",
    company: "Self-Employed",
    duration: "Approx 3 months",
    role: "Freelancer",
    description:
      "Built a full-stack e-commerce platform using React, BackendlessDB, and Stripe.",
    points: [
      "Improved engagement by 30%",
      "Reduced transaction time by 45%",
      "Built scalable frontend with React + Zustand",
    ],
  },
  {
    title: "React Native Developer Intern",
    company: "Meon Technology",
    duration: "Add timeline",
    role: "Intern",
    description:
      "Worked on cross-platform mobile applications using React Native.",
    points: [
      "Built mobile features",
      "Created reusable UI components",
      "Integrated APIs",
      "Optimized performance",
    ],
  },
];

const Experience = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold"
      >
        Experience
      </motion.h1>

      <p className="text-gray-400 mt-2 mb-12">My Work Profile</p>

      {/* Timeline wrapper */}
      <div className="relative w-full max-w-4xl">

        {/* Base line */}
        <div className="absolute left-6 top-0 h-full w-[2px] bg-gray-700"></div>

        {/* Animated progress line */}
        <div
          className="absolute left-6 top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-green-400 to-white"
          style={{
            height: `${scrollProgress}%`,
            transition: "height 0.2s ease-out",
          }}
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative pl-16 mb-14"
          >
            {/* Dot */}
            <div className="absolute left-[18px] top-2 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-lg"></div>

            {/* Animated border card */}
            <div className="relative p-[2px] rounded-xl animated-border">

              <div className="bg-[#111] p-6 rounded-xl">
                <h2 className="text-xl font-semibold">{exp.title}</h2>
                <p className="text-gray-400 text-sm">
                  {exp.company} • {exp.role} • {exp.duration}
                </p>

                <p className="text-gray-300 mt-3 text-sm leading-relaxed">
                  {exp.description}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-gray-300 list-disc pl-5">
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated border CSS */}
      <style>{`
        .animated-border {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
        }

        .animated-border::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 2px;
          border-radius: 12px;
          background: linear-gradient(270deg, #00f5ff, #00ff88, #ffffff, #00f5ff);
          background-size: 400% 400%;
          animation: borderMove 6s ease infinite;
          z-index: 0;

          -webkit-mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        @keyframes borderMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

    </div>
  );
};

export default Experience;