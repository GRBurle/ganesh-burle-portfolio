import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { experience } from '../data';
import { Briefcase, Calendar, CheckCircle } from 'lucide-react';

const ExperienceItem: React.FC<{ exp: any, index: number }> = ({ exp, index }) => {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div 
      ref={itemRef}
      style={{ opacity }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative"
    >
      {/* Left side: Sticky info */}
      <div className="lg:col-span-5 relative">
        <div className="lg:sticky lg:top-40">
          
          {/* Huge typography watermark */}
          <div className="absolute -top-10 -left-4 text-[120px] md:text-[180px] font-black font-heading text-foreground/[0.03] select-none pointer-events-none tracking-tighter leading-none hidden md:block z-0">
            {exp.duration.split(' ')[0]}
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20 shadow-inner">
               <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
               <span className="font-mono text-xs font-bold tracking-widest uppercase">{exp.duration}</span>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 leading-tight tracking-tight">
              {exp.role}
            </h3>
            <h4 className="text-2xl md:text-3xl text-foreground/60 flex items-center gap-4 font-light mb-8">
               <Briefcase size={28} className="text-primary/70" /> {exp.company}
            </h4>
            
            {exp.description && (
              <p className="text-lg text-foreground/60 leading-relaxed font-light max-w-md hidden lg:block">
                {exp.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right side: Parallax content */}
      <div className="lg:col-span-7">
        <motion.div 
          style={{ y }} 
          className="glass p-8 md:p-12 lg:p-16 rounded-[2.5rem] border border-foreground/10 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <div className="relative z-10">
            {exp.description && (
              <p className="text-lg text-foreground/60 leading-relaxed font-light mb-10 pl-5 border-l-2 border-primary/30 lg:hidden block">
                {exp.description}
              </p>
            )}

            <h5 className="font-mono text-sm tracking-widest uppercase text-primary/80 mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-primary/50 block"></span>
              Key Responsibilities
            </h5>
            
            <ul className="space-y-6 mb-12">
               {exp.responsibilities.map((resp: string, idx: number) => (
                 <motion.li 
                   key={idx} 
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ delay: idx * 0.1 + 0.2, duration: 0.5 }}
                   className="flex items-start gap-5"
                 >
                    <div className="mt-1 w-8 h-8 rounded-full bg-foreground/5 group-hover:bg-primary/10 flex items-center justify-center flex-shrink-0 border border-foreground/10 group-hover:border-primary/20 transition-colors duration-500">
                      <CheckCircle size={16} className="text-foreground/50 group-hover:text-primary transition-colors duration-500" />
                    </div>
                    <span className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">{resp}</span>
                 </motion.li>
               ))}
            </ul>

            {exp.skillsUsed && (
              <div className="mb-10 w-full">
                <h5 className="font-mono text-xs tracking-widest uppercase text-foreground/40 mb-5 block">Technologies & Tools</h5>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {exp.skillsUsed.map((skill: string, idx: number) => (
                    <span key={idx} className="px-4 py-2 rounded-full bg-background/50 border border-foreground/10 text-sm font-medium text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {exp.impact && (
              <div className="w-full bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 relative overflow-hidden group/impact">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover/impact:scale-[2] transition-transform duration-700"></div>
                <h5 className="font-mono text-xs tracking-widest uppercase text-primary/60 mb-3 block">Key Impact</h5>
                <p className="text-lg md:text-xl font-medium text-foreground/90 relative z-10 leading-relaxed">
                  "{exp.impact}"
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <div className="w-full pt-12 pb-24 relative">
      {/* Background decorations */}
      <div className="fixed top-1/4 left-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen"></div>
      <div className="fixed bottom-1/4 right-[5%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <section className="mb-20 text-center max-w-3xl mx-auto">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter"
           >
             Professional <span className="text-primary">Journey</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-foreground/70 leading-relaxed"
           >
             A track record of building premium web experiences, architecting scalable solutions, and driving frontend innovation.
           </motion.p>
        </section>

        <div className="relative space-y-32 md:space-y-48 lg:space-y-64">
           {experience.map((exp, index) => (
             <ExperienceItem key={index} exp={exp} index={index} />
           ))}
        </div>
      </div>
    </div>
  );
}
