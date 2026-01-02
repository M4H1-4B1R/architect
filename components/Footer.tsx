
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Rocket, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('success'), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Contact Form */}
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Let's Launch</h2>
            <p className="text-slate-400 mb-10">Have a vision that needs clarifying? Let's build something exceptional together.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                  <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-400 transition-colors" placeholder="Alex Rivera" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                  <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-400 transition-colors" placeholder="alex@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                <textarea rows={4} required className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-400 transition-colors" placeholder="Tell me about your project..."></textarea>
              </div>

              <motion.button
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${status === 'success' ? 'bg-green-500 text-white' : 'bg-white text-slate-950'}`}
              >
                {status === 'idle' && (
                  <>
                    Send Message <Send size={20} />
                  </>
                )}
                {status === 'sending' && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        className="w-2 h-2 rounded-full bg-slate-950"
                      />
                    ))}
                  </div>
                )}
                {status === 'success' && (
                  <>
                    Launch Initiated! <Rocket size={20} />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-12 flex gap-6">
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Twitter size={20} /></a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Github size={20} /></a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Right: 3D Visual Simulation */}
          <div className="relative h-[400px] flex items-center justify-center">
             <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(34,211,238,0.1),transparent)"></div>
             
             <motion.div 
               animate={hovered ? { scale: 1.1, rotateY: 20 } : { scale: 1, rotateY: 0 }}
               className="relative z-10 w-64 h-64 flex items-center justify-center"
             >
                <div className={`w-48 h-48 rounded-3xl glass flex items-center justify-center border-4 transition-all duration-500 ${hovered ? 'border-green-400 shadow-[0_0_50px_rgba(74,222,128,0.4)]' : 'border-white/10'}`}>
                   <Rocket size={80} className={`transition-all duration-500 ${hovered ? 'text-green-400 -translate-y-4' : 'text-white'}`} />
                </div>
                
                {/* 3D button press feel layers */}
                <div className="absolute inset-0 w-48 h-48 mx-auto my-auto rounded-3xl bg-slate-800 -z-10 translate-y-2 translate-x-2"></div>
             </motion.div>

             <div className="absolute bottom-0 text-center w-full">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Orbital Systems Online</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Footer;
