
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Layers, Monitor, ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 'routemaster',
    title: 'RouteMaster',
    category: 'Dashboard / Visualization',
    description: 'A 3D isometric transportation hub managing complex logistics through a simplified glass interface.',
    color: 'from-cyan-500/20 to-cyan-500/5',
    borderColor: 'border-cyan-500/30'
  },
  {
    id: 'saas',
    title: 'Pulse SaaS',
    category: 'Enterprise / Analytics',
    description: 'B2B platform visualizing real-time metrics with high-performance WebGL charts.',
    color: 'from-purple-500/20 to-purple-500/5',
    borderColor: 'border-purple-500/30'
  },
  {
    id: 'nexus',
    title: 'Nexus OS',
    category: 'Operating System Design',
    description: 'Exploring the future of spatial computing and glass-based interface systems.',
    color: 'from-white/10 to-transparent',
    borderColor: 'border-white/20'
  }
];

// Fix: Explicitly typing ProjectCard as React.FC ensures React's built-in props like 'key' are handled correctly
const ProjectCard: React.FC<{ project: typeof projects[0] }> = ({ project }) => {
  return (
    <motion.div 
      className="relative flex-shrink-0 w-[80vw] md:w-[45vw] h-[60vh] md:h-[70vh] mr-12 group"
    >
      <div className={`absolute inset-0 glass rounded-3xl border-2 ${project.borderColor} overflow-hidden`}>
        {/* Project Content */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`}></div>
        
        {/* Mockup visual */}
        <div className="absolute inset-0 flex items-center justify-center p-12">
           <motion.div 
             whileHover={{ rotateX: 20, rotateY: -10, scale: 1.05 }}
             className="relative w-full aspect-video bg-slate-900 rounded-xl border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center"
           >
              <img src={`https://picsum.photos/seed/${project.id}/800/450`} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" />
              <div className="z-10 flex flex-col items-center">
                 <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-4">
                    <Monitor className="text-white" size={32} />
                 </div>
                 <div className="flex gap-2">
                    <div className="w-12 h-1 bg-cyan-400 rounded-full"></div>
                    <div className="w-6 h-1 bg-white/20 rounded-full"></div>
                 </div>
              </div>

              {/* Hover layers effect simulation */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                 <motion.div 
                    initial={{ y: 0 }}
                    whileHover={{ y: -30 }}
                    className="absolute top-10 left-10 p-4 glass rounded-lg"
                 >
                    <Layers size={16} />
                 </motion.div>
              </div>
           </motion.div>
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-slate-950 to-transparent">
           <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest">{project.category}</span>
           <h3 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">{project.title}</h3>
           <p className="text-slate-400 max-w-sm text-sm md:text-base">{project.description}</p>
           
           <button className="mt-8 flex items-center gap-2 text-white font-medium hover:text-cyan-400 transition-colors">
              View Project <ExternalLink size={16} />
           </button>
        </div>
      </div>
    </motion.div>
  );
};

const Arsenal: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section id="work" ref={targetRef} className="relative h-[300vh] bg-slate-950">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <h2 className="text-4xl md:text-6xl font-heading font-bold flex items-center gap-4">
            The Arsenal <ArrowRight className="text-cyan-400" />
          </h2>
          <p className="text-slate-500 mt-2">Selected works showcasing technical precision and design clarity.</p>
        </div>

        <motion.div style={{ x }} className="flex pl-6 md:pl-24">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          
          {/* Final Call to Action in scroll */}
          <div className="flex-shrink-0 w-[50vw] h-[70vh] flex items-center justify-center">
             <div className="text-center">
                <h4 className="text-2xl font-heading mb-4">Want to see more?</h4>
                <button className="px-8 py-4 glass rounded-full hover:bg-white/10 transition-all border border-cyan-400/50 text-cyan-400">
                   Explore Full Archive
                </button>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Arsenal;
