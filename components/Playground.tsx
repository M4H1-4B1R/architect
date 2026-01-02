
import React from 'react';
import { motion } from 'framer-motion';
import { Ghost, Box, Globe, Cpu } from 'lucide-react';

const experiments = [
  {
    title: "Lost in Void",
    description: "Interactive 404 galaxy experiment with gravity physics.",
    icon: <Ghost className="text-cyan-400" />,
    color: "bg-cyan-500/20"
  },
  {
    title: "Planet Core",
    description: "3D procedural planet generation with GLSL shaders.",
    icon: <Globe className="text-purple-400" />,
    color: "bg-purple-500/20"
  },
  {
    title: "Neural Mesh",
    description: "Real-time visualization of data flowing through network nodes.",
    icon: <Cpu className="text-white" />,
    color: "bg-white/10"
  },
  {
    title: "Box Physics",
    description: "Constraint-based collision systems in 3D space.",
    icon: <Box className="text-amber-400" />,
    color: "bg-amber-500/20"
  }
];

const Playground: React.FC = () => {
  return (
    <section id="playground" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">The Playground</h2>
          <p className="text-slate-400">A collection of creative coding, motion experiments, and 3D research that informs my daily work.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiments.map((exp, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
            >
              <div className={`absolute -right-8 -top-8 w-24 h-24 ${exp.color} rounded-full blur-2xl group-hover:scale-150 transition-transform`}></div>
              
              <div className="mb-6 p-4 bg-white/5 w-fit rounded-xl border border-white/10">
                {exp.icon}
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">{exp.title}</h3>
              <p className="text-sm text-slate-500 mb-6">{exp.description}</p>
              
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-cyan-400 transition-colors">
                Run Experiment <div className="w-8 h-[1px] bg-current"></div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 p-12 glass rounded-3xl border border-dashed border-white/20 text-center">
           <div className="relative inline-block">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 rounded-full border-2 border-dashed border-cyan-400/30 flex items-center justify-center"
              >
                 <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 blur-md opacity-20"></div>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-cyan-400">
                 ACTIVE LAB
              </div>
           </div>
           <p className="mt-6 text-slate-500 text-sm max-w-sm mx-auto">
             "Experiments in Motion & 3D" — Always building, always breaking things to learn how they work.
           </p>
        </div>
      </div>
    </section>
  );
};

export default Playground;
