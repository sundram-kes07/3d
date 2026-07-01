import React from 'react';
import { motion } from 'framer-motion';

const workshopsList = [
  { title: 'Intro to Quantum Computing', instructor: 'Dr. Alan Smith', time: '10:00 AM - 12:00 PM' },
  { title: 'Building with Web3', instructor: 'Sarah Jenkins', time: '01:00 PM - 03:00 PM' },
  { title: 'AI in Generative Art', instructor: 'David Chen', time: '04:00 PM - 06:00 PM' },
];

function Workshops() {
  return (
    <section id="workshops" className="py-24 relative overflow-hidden bg-black/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Hands-on <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Workshops</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Learn directly from industry experts and get practical experience.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {workshopsList.map((workshop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center group hover:bg-white/5 transition-colors"
            >
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {workshop.title}
                </h3>
                <p className="text-gray-400 text-sm">Instructor: {workshop.instructor}</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-4">
                <span className="text-pink-400 font-mono bg-pink-500/10 px-4 py-2 rounded-lg border border-pink-500/20">
                  {workshop.time}
                </span>
                <button className="px-6 py-2 rounded-lg bg-white/10 hover:bg-purple-500 text-white font-semibold transition-colors">
                  Register
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Workshops;
