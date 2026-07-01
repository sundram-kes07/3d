import React from 'react';
import { motion } from 'framer-motion';

const compsList = [
  { title: 'Code Golf', prize: '$5,000', format: 'Individual' },
  { title: 'Startup Pitch', prize: '$10,000', format: 'Team (2-4)' },
  { title: 'Capture The Flag', prize: '$7,500', format: 'Team (up to 5)' },
];

function Competitions() {
  return (
    <section id="competitions" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-right"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Competitions</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl ml-auto">
            Win massive prizes and showcase your talent to top recruiters.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {compsList.map((comp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4">
                <span className="text-emerald-400 text-sm font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  {comp.format}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mt-8 mb-2 group-hover:text-emerald-400 transition-colors">
                {comp.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6">Prize Pool</p>
              <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                {comp.prize}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Competitions;
