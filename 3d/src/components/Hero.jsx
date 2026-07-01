import React from 'react';
import { motion } from 'framer-motion';
import Scene3D from './Scene3D';

function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Scene3D />
      
      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030014]/50 to-[#030014] z-0"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500">
              TECHFEST 2026
            </span>
          </h1>
          
          <p className="text-2xl md:text-4xl font-semibold mb-8 text-gray-200 tracking-widest uppercase">
            Innovate. Create. Inspire.
          </p>
          
          <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg md:text-xl">
            Join the biggest technology festival of the year. Experience the future of AI, Robotics, and Space tech.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#explore"
              className="w-48 py-4 rounded-full bg-white text-black font-bold text-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all hover:scale-105"
            >
              Explore
            </a>
            <a
              href="#events"
              className="w-48 py-4 rounded-full border border-purple-500/50 glass text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:bg-purple-500/20 hover:scale-105"
            >
              Events
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
