import React from 'react';
import { motion } from 'framer-motion';

const eventsList = [
  { title: 'AI Challenge', category: 'Artificial Intelligence', date: 'Day 1' },
  { title: 'Hackathon', category: 'Software Development', date: 'Day 1-2' },
  { title: 'Robo Wars', category: 'Robotics', date: 'Day 2' },
  { title: 'Web3 Summit', category: 'Blockchain', date: 'Day 3' },
  { title: 'UI/UX Designathon', category: 'Design', date: 'Day 2' },
  { title: 'Esports Arena', category: 'Gaming', date: 'Day 3' },
];

function Events() {
  return (
    <section id="events" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Flagship <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Events</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Compete with the best minds across various domains of technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsList.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {event.category}
                </span>
                <span className="text-gray-500 text-sm font-medium">{event.date}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {event.title}
              </h3>
              <p className="text-gray-400 mb-6 text-sm">
                Join the ultimate battle of wits and showcase your skills to the world.
              </p>
              <button className="text-cyan-400 font-semibold text-sm group-hover:underline">
                View Details →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] -z-10"></div>
    </section>
  );
}

export default Events;
