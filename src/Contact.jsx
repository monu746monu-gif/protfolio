import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold"
      >
        Contact
      </motion.h1>

      <p className="text-gray-300 mt-3 text-xl">
        Let’s work together
      </p>

      <p className="text-gray-500 mt-1 mb-8">
        Let’s get in touch
      </p>

      {/* Email Button */}
      <motion.a
        href="mailto:monupoonia746@gmail.com"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-green-400 to-white text-black font-semibold rounded-full shadow-lg"
      >
        monupoonia746@gmail.com
      </motion.a>

      {/* Form Box */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 w-full max-w-xl bg-[#111] p-8 rounded-xl shadow-xl border border-gray-700"
      >
        <h2 className="text-xl font-semibold mb-6">To Connect</h2>

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-600 focus:border-cyan-400 outline-none"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Email</label>
          <input
            type="email"
            placeholder="Your email"
            className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-600 focus:border-green-400 outline-none"
          />
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="text-sm text-gray-400">Message</label>
          <textarea
            rows="4"
            placeholder="Write your message..."
            className="w-full mt-2 p-3 rounded-lg bg-black border border-gray-600 focus:border-white outline-none"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 via-green-400 to-white text-black font-semibold"
        >
          Send Message
        </motion.button>
      </motion.div>

    </div>
  );
};

export default Contact;