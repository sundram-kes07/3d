import React from 'react';
import { motion } from 'framer-motion';

const sponsors = [
  'TechCorp', 'InnovateX', 'QuantumSys', 'Nexus', 'CyberDyne', 'FutureWorks'
];

function Sponsors() {
  return (
    <section id="sponsors" className="py-24 relative bg-black/40">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Backed by <span className="text-gray-400">Industry Leaders</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-2xl md:text-3xl font-black text-gray-600 uppercase tracking-widest hover:text-white transition-colors cursor-default"
            >
              {sponsor}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sponsors;
