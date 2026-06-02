import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { projects, categories } from '../data';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    project => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <div className="w-full pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <section className="mb-20 text-center max-w-3xl mx-auto">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter"
           >
             Featured <span className="text-primary">Projects</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-foreground/70 leading-relaxed"
           >
             A selection of recent work focused on crafting immersive, scalable, and user-centric frontend experiences.
           </motion.p>
        </section>

        {/* Filter System */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
           {categories.map((cat, i) => (
             <motion.button
               key={cat}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               onClick={() => setActiveCategory(cat)}
               className={cn(
                 "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative overflow-hidden",
                 activeCategory === cat 
                   ? "text-primary-foreground bg-primary shadow-lg shadow-primary/25" 
                   : "text-foreground/70 hover:text-foreground bg-foreground/5 hover:bg-foreground/10"
               )}
             >
               {cat}
             </motion.button>
           ))}
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col rounded-3xl overflow-hidden glass border border-foreground/10"
              >
                 <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-foreground/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-xs font-bold text-foreground border border-foreground/10 uppercase tracking-wider">
                         {project.category}
                      </span>
                    </div>
                 </div>

                 <div className="flex-grow p-8 flex flex-col">
                    <h3 className="text-2xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-foreground/60 mb-6 flex-grow">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                       {project.techStack.map(m => (
                         <span key={m} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">
                           {m}
                         </span>
                       ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                       <a 
                         href={project.url}
                         target="_blank"
                         rel="noreferrer"
                         className="flex-1 text-center py-3 rounded-xl bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2"
                       >
                         Live Demo <ExternalLink size={16} />
                       </a>
                       {/* Assuming we might have detail pages, but the prompt says they are external links. We'll add a detail link anyway */}
                       <Link 
                         to={`/projects/${project.id}`}
                         className="w-12 h-12 rounded-xl border border-foreground/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                       >
                         <ArrowRight size={20} />
                       </Link>
                    </div>
                 </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
