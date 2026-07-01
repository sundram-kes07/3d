import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Cpu, Globe } from 'lucide-react';

const features = [
  {
    icon: <Rocket className="w-10 h-10 text-cyan-400" />,
    title: 'Future Tech',
    description: 'Experience breakthroughs in aerospace and quantum computing.',
  },
  {
    icon: <Cpu className="w-10 h-10 text-purple-400" />,
    title: 'AI & Robotics',
    description: 'Interact with state-of-the-art humanoid robots and AI systems.',
  },
  {
    icon: <Globe className="w-10 h-10 text-blue-400" />,
    title: 'Cyberpunk Worlds',
    description: 'Immerse yourself in virtual realities and the metaverse.',
  },
];

function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Techfest</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Techfest 2026 is the premier destination for visionaries, creators, and tech enthusiasts. 
            Step into the future where artificial intelligence, robotics, and cyberpunk aesthetics converge.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="mb-6 bg-[#030014]/50 w-16 h-16 rounded-full flex items-center justify-center border border-purple-500/30">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -translate-y-1/2 -z-10"></div>
    </section>
  );
}

export default About;
