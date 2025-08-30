import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const iconVariants = {
  hidden: { opacity: 0, scale: 0.7, y: 40 },
  visible: (custom) => ({
    opacity: 0.4,
    scale: 1,
    y: 0,
    transition: { delay: custom * 0.3, duration: 1, type: "spring" },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 60 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, type: "spring" } },
};

const SignUp = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-teal-300 to-yellow-100 relative overflow-hidden font-sans">
      {/* Floating vacation icons */}
      <AnimatePresence>
        {show && (
          <>
            <motion.div
              className="absolute top-16 left-12 text-7xl pointer-events-none"
              custom={1}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={iconVariants}
            >
              ✈️
            </motion.div>
            <motion.div
              className="absolute bottom-20 right-16 text-7xl pointer-events-none"
              custom={2}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={iconVariants}
            >
              🧳
            </motion.div>
            <motion.div
              className="absolute top-1/3 right-1/4 text-8xl pointer-events-none"
              custom={3}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={iconVariants}
              style={{ opacity: 0.3 }}
            >
              🌏
            </motion.div>
            <motion.div
              className="absolute bottom-1/4 left-1/4 text-6xl pointer-events-none"
              custom={4}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={iconVariants}
              style={{ opacity: 0.3 }}
            >
              🗺️
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SignUp Card */}
      <motion.div
        className="relative bg-white/30 backdrop-blur-2xl p-12 rounded-[2rem] shadow-2xl w-full max-w-md border border-white/40"
        initial="hidden"
        animate={show ? "visible" : "hidden"}
        variants={cardVariants}
      >
        {/* Logo */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          <motion.span
            className="text-5xl pointer-events-none inline-block"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            whileHover={{ rotate: -360, transition: { duration: 5, ease: "linear" } }}
          >
            🧭
          </motion.span>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-500 via-teal-400 to-blue-800 bg-clip-text text-transparent tracking-tight ovo-font">
            Travel Story
          </h1>
        </motion.div>

        <motion.p
          className="text-center text-blue-900/80 font-medium mb-10 text-lg ovo-font"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          Join us and start your adventure! ✨
        </motion.p>

        {/* SignUp Form */}
        <form className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <label
              htmlFor="name"
              className="block text-blue-900 font-semibold mb-2 ovo-font"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-5 py-3 rounded-xl border border-blue-300/50 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-md placeholder-gray-400 focus:placeholder-transparent"
              placeholder="Enter your full name"
              autoComplete="name"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            <label
              htmlFor="email"
              className="block text-blue-900 font-semibold mb-2 ovo-font"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-5 py-3 rounded-xl border border-blue-300/50 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-md placeholder-gray-400 focus:placeholder-transparent"
              placeholder="Enter your email"
              autoComplete="email"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6, duration: 0.5 }}
          >
            <label
              htmlFor="password"
              className="block text-blue-900 font-semibold mb-2 ovo-font"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-5 py-3 rounded-xl border border-blue-300/50 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-md placeholder-gray-400 focus:placeholder-transparent"
              placeholder="Enter your password"
              autoComplete="new-password"
            />
          </motion.div>

          <motion.button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-teal-400 to-blue-600 text-white font-bold rounded-xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300 cursor-pointer ovo-font"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}
          >
            Sign Up
          </motion.button>
        </form>

        {/* Footer */}
        <motion.div
          className="mt-6 text-center text-blue-900/80 ovo-font"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <span>Already have an account?</span>
          <a
            href="/login"
            className="ml-2 font-semibold underline hover:text-blue-800 transition"
          >
            Login
          </a>
        </motion.div>
      </motion.div>

      {/* Custom Font */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Ovo&display=swap');
          .ovo-font {
            font-family: 'Ovo', serif;
          }
        `}
      </style>
    </div>
  );
};

export default SignUp;