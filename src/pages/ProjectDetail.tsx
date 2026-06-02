import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Layout, Smartphone, Monitor } from 'lucide-react';
import { projects } from '../data';
import { cn } from '../lib/utils';

function IframePreview({ url, width, className }: { url: string, width: number, className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  
  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      if (entries[0] && entries[0].contentRect.width > 0) {
        setScale(entries[0].contentRect.width / width);
      }
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <iframe 
        src={url} 
        title="Preview" 
        className="absolute top-0 left-0 border-none origin-top-left pointer-events-auto"
        style={{ 
          width: `${width}px`, 
          height: `${100 / scale}%`, 
          transform: `scale(${scale})` 
        }}
      />
    </div>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold mb-4 font-heading">Project Not Found</h1>
        <p className="text-foreground/70 mb-8">The project you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => navigate('/projects')} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="w-full pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative z-20">
               <button 
                 onClick={() => navigate('/projects')}
                 className="inline-flex items-center gap-2 mb-10 px-5 py-2.5 rounded-full border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 text-foreground/80 hover:text-foreground transition-all duration-300 text-sm font-medium hover:-translate-x-1"
               >
                 <ArrowLeft size={16} /> Back to Projects
               </button>
               
               <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 border border-primary/20">
                 <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                 <span className="font-mono text-xs font-bold tracking-widest uppercase">{project.category}</span>
               </div>
               
               <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-8 leading-tight">
                 {project.title}
               </h1>
               
               <p className="text-xl text-foreground/70 mb-10 max-w-lg leading-relaxed">
                 {project.description.slice(0, 150)}{project.description.length > 150 ? '...' : ''}
               </p>
               
               <div className="flex flex-wrap gap-4">
                 <a 
                   href={project.url}
                   target="_blank"
                   rel="noreferrer"
                   className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:scale-105 transition-transform max-w-max gap-2 shadow-lg shadow-primary/25"
                 >
                   Visit Live Site <ExternalLink size={18} />
                 </a>
               </div>
            </div>
            
            <div className="relative z-10 hidden lg:block">
               <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border border-foreground/10 group">
                  <div className="absolute inset-0 bg-foreground/5 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
               </div>
               {/* Decorative elements */}
               <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
               <div className="absolute -top-6 -right-6 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
            </div>
          </div>
        </section>
      </div>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           
           {/* Detailed Description */}
           <div className="lg:col-span-2 glass rounded-3xl p-8 md:p-12 border border-foreground/10">
              <h2 className="text-3xl font-bold font-heading mb-6">Project Overview</h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-12">
                {project.description}
              </p>

               <h2 className="text-3xl font-bold font-heading mb-6">Key Features</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {project.features.map((feature, i) => (
                   <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 border border-foreground/5">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                         <span className="font-bold font-mono text-xs">{i+1}</span>
                      </div>
                      <span className="font-medium text-foreground/80">{feature}</span>
                   </div>
                 ))}
               </div>
           </div>

           {/* Meta Info */}
           <div className="space-y-8">
              <div className="glass rounded-3xl p-8 border border-foreground/10">
                 <h3 className="text-xl font-bold font-heading mb-6">Technologies</h3>
                 <div className="flex flex-wrap gap-2">
                   {project.techStack.map(tech => (
                     <span key={tech} className="px-4 py-2 bg-foreground/5 rounded-lg text-sm font-medium border border-foreground/5">
                       {tech}
                     </span>
                   ))}
                 </div>
              </div>

              <div className="glass rounded-3xl p-8 border border-foreground/10">
                 <h3 className="text-xl font-bold font-heading mb-6">Project Scope</h3>
                 <ul className="space-y-4">
                   <li className="flex items-center justify-between pb-4 border-b border-foreground/5">
                      <span className="text-foreground/60 flex items-center gap-2"><Layout size={16}/> Design</span>
                      <span className="font-medium">Premium</span>
                   </li>
                   <li className="flex items-center justify-between pb-4 border-b border-foreground/5">
                      <span className="text-foreground/60 flex items-center gap-2"><Smartphone size={16}/> Responsive</span>
                      <span className="font-medium">100% Mobile Ready</span>
                   </li>
                   <li className="flex items-center justify-between pt-2">
                      <span className="text-foreground/60 flex items-center gap-2"><Monitor size={16}/> Platform</span>
                      <span className="font-medium text-primary">Web</span>
                   </li>
                 </ul>
              </div>
           </div>
        </div>
      </section>

      {/* Device Previews */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-24">
         <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
           <h2 className="text-4xl font-bold font-heading text-center md:text-left mb-0">Responsive <span className="text-primary">Showcase</span></h2>
           
           <div className="flex bg-foreground/10 p-1.5 rounded-full border border-foreground/5 shadow-inner">
             <button 
               onClick={() => setDevice('desktop')}
               className={cn(
                 "flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all",
                 device === 'desktop' ? "bg-background text-foreground shadow-sm" : "text-foreground/60 hover:text-foreground"
               )}
             >
               <Monitor size={18} /> Desktop
             </button>
             <button 
               onClick={() => setDevice('mobile')}
               className={cn(
                 "flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all",
                 device === 'mobile' ? "bg-background text-foreground shadow-sm" : "text-foreground/60 hover:text-foreground"
               )}
             >
               <Smartphone size={18} /> Mobile
             </button>
           </div>
         </div>
         
         <div className="relative max-w-5xl mx-auto flex justify-center items-center h-[550px] sm:h-[650px] md:h-[750px] bg-foreground/5 rounded-[3rem] border border-foreground/10 overflow-hidden p-4 md:p-8 shadow-inner">
            <AnimatePresence mode="wait">
              {device === 'desktop' && (
                <motion.div
                  key="desktop"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center max-w-4xl"
                >
                  <div className="relative rounded-t-xl overflow-hidden border-[6px] md:border-8 border-b-0 border-foreground/20 bg-foreground/5 w-full h-full max-h-[600px] flex flex-col shadow-2xl">
                     <div className="h-8 md:h-10 bg-foreground/10 flex items-center px-4 gap-2 border-b border-foreground/10 z-20 flex-shrink-0">
                       <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-400"></div>
                       <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-400"></div>
                       <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-400"></div>
                       <div className="mx-auto w-1/2 h-5 md:h-6 bg-background rounded-md opacity-50 text-[10px] md:text-[12px] text-center flex items-center justify-center font-mono text-foreground/50 overflow-hidden text-ellipsis whitespace-nowrap px-2">
                         {project.url}
                       </div>
                     </div>
                     <IframePreview 
                       url={project.url} 
                       width={1440} 
                       className="flex-1 bg-background z-10" 
                     />
                  </div>
                </motion.div>
              )}

              {device === 'mobile' && (
                <motion.div
                  key="mobile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full flex items-center justify-center py-4"
                >
                  <div className="relative w-full max-w-[340px] sm:max-w-[375px] aspect-[9/19] h-full max-h-[700px] rounded-[2.5rem] md:rounded-[3rem] border-8 md:border-[12px] border-foreground bg-background shadow-2xl overflow-hidden flex flex-col z-30 mx-auto ring-1 ring-foreground/20">
                     <div className="w-[40%] h-4 md:h-6 bg-foreground absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20 shadow-lg"></div>
                     <div className="flex-1 bg-background relative overflow-hidden pt-[16px] md:pt-[24px] flex flex-col">
                       <IframePreview 
                         url={project.url} 
                         width={375} 
                         className="flex-1" 
                       />
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
         </div>
      </section>
    </div>
  );
}
