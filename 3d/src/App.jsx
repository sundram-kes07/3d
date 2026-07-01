import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Workshops from './components/Workshops';
import Competitions from './components/Competitions';
import Sponsors from './components/Sponsors';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#030014] min-h-screen text-white relative selection:bg-purple-500/30">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Events />
        <Workshops />
        <Competitions />
        <Sponsors />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
