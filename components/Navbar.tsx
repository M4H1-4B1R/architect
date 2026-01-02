
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">
          A
        </div>
        <span className="font-heading font-bold text-xl tracking-tight hidden sm:block">ARCHITECT</span>
      </div>
      
      <div className="glass px-6 py-2 rounded-full flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>
        <a href="#playground" className="hover:text-cyan-400 transition-colors">Playground</a>
        <a href="#process" className="hover:text-cyan-400 transition-colors">Process</a>
        <a href="#contact" className="hover:text-cyan-400 transition-colors px-4 py-1.5 bg-white/5 rounded-full border border-white/10">Contact</a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
