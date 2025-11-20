'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center text-center z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-xl md:text-2xl text-cyan-400 font-medium tracking-wider mb-4 uppercase">
          Hello, I am
        </h2>
        <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Alauddin
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto px-4">
          Full-Stack Product Developer & AI Engineer
        </p>
      </motion.div>

      <motion.div
        className="absolute bottom-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <ArrowDown className="text-white/50 animate-bounce" size={32} />
      </motion.div>
    </div>
  );
}
