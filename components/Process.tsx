
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Search, Grid, Diamond } from 'lucide-react';

const steps = [
  {
    title: "Discovery",
    icon: <Search className="text-cyan-400" size={32} />,
    description: "Deep-diving into the problem space, user needs, and business objectives to define clear architecture.",
    color: "cyan"
  },
  {
    title: "Structure",
    icon: <Grid className="text-purple-400" size={32} />,
    description: "Building the wireframe grid and logical data flow that forms the foundation of the user experience.",
    color: "purple"
  },
  {
    title: "Refinement",
    icon: <Diamond className="text-white" size={32} />,
    description: "Polishing every interaction and visual element until it reaches a diamond-grade finish.",
    color: "white"
  }
];

// Fix: Explicitly typing ProcessCard as React.FC ensures React's built-in props like 'key' are handled correctly
const ProcessCard: React.FC<{ step: typeof steps[0], index: number }> = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5, once: false });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.2, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.2, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.8 }}
      className={`relative p-10 glass rounded-3xl border ${isInView ? 'border-white/30' : 'border-white/5'} transition-all duration-700 w-full max-w-xl ${index % 2 === 0 ? 'ml-0 mr-auto' : 'ml-auto mr-0'}`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 -z-10 bg-${step.color}-500/10 blur-[60px] rounded-full`}></div>
      
      <div className="flex items-start gap-6">
        <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${isInView ? 'shadow-[0_0_20px_rgba(255,255,255,0.1)]' : ''}`}>
          {step.icon}
        </div>
        <div>
          <span className="text-xs font-bold tracking-[0.3em] text-slate-500 uppercase">Phase 0{index + 1}</span>
          <h3 className="text-2xl font-heading font-bold mt-1 mb-4">{step.title}</h3>
          <p className="text-slate-400 leading-relaxed">{step.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={containerRef} className="py-24 relative overflow-hidden bg-slate-950">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">The Logic Layer</h2>
          <p className="text-slate-500 max-w-lg mx-auto italic">How wireframe sketches transform into polished realities.</p>
        </div>

        <div className="relative max-w-5xl mx-auto space-y-32">
          {/* SVG Data Stream Path */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 -z-10 pointer-events-none hidden md:block">
            <svg width="100%" height="100%" viewBox="0 0 4 1000" fill="none" preserveAspectRatio="none">
              <path d="M2 0V1000" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
              <motion.path 
                d="M2 0V1000" 
                stroke="url(#lineGradient)" 
                strokeWidth="4" 
                strokeLinecap="round"
                style={{ pathLength }}
              />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#22d3ee" />
                  <stop offset="0.5" stopColor="#a855f7" />
                  <stop offset="1" stopColor="#ffffff" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Animated Glow */}
            <motion.div 
               style={{ top: useTransform(pathLength, [0, 1], ["0%", "100%"]) }}
               className="absolute -left-1.5 w-4 h-4 rounded-full bg-cyan-400 blur-sm shadow-[0_0_15px_#22d3ee]"
            />
          </div>

          {steps.map((step, i) => (
            <ProcessCard key={i} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
