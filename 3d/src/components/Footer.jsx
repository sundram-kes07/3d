import React from 'react';
import { Globe, MessageCircle, Hash, Video } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030014] pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold text-white tracking-widest text-glow mb-6">
              TECHFEST'26
            </h2>
            <p className="text-gray-400 max-w-sm mb-8">
              The premier destination for visionaries, creators, and tech enthusiasts. 
              Join us in shaping the future of technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 glass rounded-full hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="p-2 glass rounded-full hover:bg-purple-500/20 text-gray-400 hover:text-purple-400 transition-all">
                <Hash size={20} />
              </a>
              <a href="#" className="p-2 glass rounded-full hover:bg-blue-500/20 text-gray-400 hover:text-blue-400 transition-all">
                <Globe size={20} />
              </a>
              <a href="#" className="p-2 glass rounded-full hover:bg-pink-500/20 text-gray-400 hover:text-pink-400 transition-all">
                <Video size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#about" className="text-gray-400 hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#events" className="text-gray-400 hover:text-cyan-400 transition-colors">Events</a></li>
              <li><a href="#sponsors" className="text-gray-400 hover:text-cyan-400 transition-colors">Sponsors</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-cyan-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider">Legal</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Code of Conduct</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Techfest. All rights reserved.</p>
          <p>Designed with ❤️ for the Future.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
