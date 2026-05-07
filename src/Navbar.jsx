import React, { useState } from "react";
import { motion } from "framer-motion";

const navItems = ["Home", "Experience", "Projects", "Skills", "Contact"];

const Navbar = () => {
  const [active, setActive] = useState("Contact");

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-md bg-white/10 border border-white/20 shadow-lg">
        
        {navItems.map((item) => (
          <motion.button
            key={item}
            onClick={() => setActive(item)}
            
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}

            className={`
              px-5 py-2 rounded-full font-medium transition-all duration-300
              ${
                active === item
                  ? "bg-white text-black shadow-md"
                  : "text-grey-500 hover:text-grey-500 hover:bg-white/20"
              }
            `}
          >
            {item}
          </motion.button>
        ))}

      </div>
    </div>
  );
};

export default Navbar;