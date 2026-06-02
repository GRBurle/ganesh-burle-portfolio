import { motion } from 'framer-motion';
import { Download, CheckCircle2, Code2, Palette, Wrench } from 'lucide-react';
import { skills, experience } from '../data';

export function About() {
  return (
    <div className="w-full pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* 1. Hero Intro */}
        <section className="mb-20 text-center max-w-3xl mx-auto">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter"
           >
             About <span className="text-primary">Me</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-foreground/70 leading-relaxed mb-10"
           >
             Creative and detail-oriented Senior Web Designer with hands-on experience in designing responsive, user-friendly websites using modern frontend technologies.
           </motion.p>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="flex justify-center gap-4"
           >
              <button className="px-6 py-3 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform flex items-center gap-2">
                <Download size={18} /> Download Resume
              </button>
           </motion.div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-20">
            
            {/* 3. Skills Breakdown */}
            <section>
              <h2 className="text-3xl font-bold font-heading mb-8 flex items-center gap-4">
                <span className="w-12 h-[2px] bg-primary"></span> Core Competencies
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 glass rounded-3xl border border-foreground/10 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 group relative overflow-hidden shadow-lg hover:shadow-primary/5">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/5 text-foreground flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                    <Code2 size={26} />
                  </div>
                  <h3 className="text-xl font-bold mb-6 relative z-10">Frontend Architecture</h3>
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {skills.frontend.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-foreground/5 rounded-full text-sm font-medium border border-foreground/5 group-hover:border-primary/20 hover:!border-primary/50 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-8 glass rounded-3xl border border-foreground/10 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 group relative overflow-hidden shadow-lg hover:shadow-primary/5">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/5 text-foreground flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white group-hover:border-purple-500 transition-all duration-300">
                    <Palette size={26} />
                  </div>
                  <h3 className="text-xl font-bold mb-6 relative z-10">Design & UI Systems</h3>
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {skills.design.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-foreground/5 rounded-full text-sm font-medium border border-foreground/5 group-hover:border-purple-500/20 hover:!border-purple-500/50 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-8 glass rounded-3xl border border-foreground/10 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-1 group relative overflow-hidden md:col-span-2 shadow-lg hover:shadow-blue-500/5">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/5 text-foreground flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-500 transition-all duration-300">
                    <Wrench size={26} />
                  </div>
                  <h3 className="text-xl font-bold mb-6 relative z-10">Tools & Workflows</h3>
                  <div className="flex flex-wrap gap-3 relative z-10">
                    {skills.tools.map(skill => (
                      <span key={skill} className="px-5 py-2.5 bg-foreground/5 rounded-full text-sm font-medium border border-foreground/5 group-hover:border-blue-500/20 hover:!border-blue-500/50 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Experience Timeline */}
            <section>
               <h2 className="text-3xl font-bold font-heading mb-8 flex items-center gap-4">
                <span className="w-12 h-[2px] bg-primary"></span> Experience
              </h2>
              
              <div className="space-y-12 border-l-2 border-foreground/10 pl-6 ml-3">
                 {experience.map((exp, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="relative"
                   >
                     <span className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background"></span>
                     <div className="text-primary font-mono text-sm tracking-widest uppercase mb-2">{exp.duration}</div>
                     <h3 className="text-2xl font-bold font-heading mb-1">{exp.role}</h3>
                     <h4 className="text-lg text-foreground/70 mb-6">{exp.company}</h4>
                     
                     <ul className="space-y-3">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                             <CheckCircle2 size={18} className="text-primary/70 mt-1 flex-shrink-0" />
                             <span className="text-foreground/80 leading-relaxed">{resp}</span>
                          </li>
                        ))}
                     </ul>
                   </motion.div>
                 ))}
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-12">
             
             {/* 5. Education */}
             <section className="glass rounded-3xl p-8 border border-foreground/10">
               <h3 className="text-2xl font-bold font-heading mb-6">Education</h3>
               <div className="relative pl-4 border-l-2 border-primary/30">
                  <span className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-primary/70"></span>
                  <h4 className="text-lg font-bold mb-1">MSc Computer Science</h4>
                  <p className="text-foreground/70 mb-2">SPPU University, Pune</p>
                  <p className="text-sm font-mono text-primary/80">2021 – 2023</p>
               </div>
             </section>

             {/* Personal Details */}
             <section className="glass rounded-3xl p-8 border border-foreground/10">
               <h3 className="text-2xl font-bold font-heading mb-6">Personal Details</h3>
               <ul className="space-y-4 text-foreground/80">
                 <li className="flex justify-between border-b border-foreground/5 pb-2">
                   <span className="font-medium">Location</span>
                   <span className="text-right">Pune, India</span>
                 </li>
                 <li className="flex flex-col border-b border-foreground/5 pb-2">
                   <span className="font-medium mb-2">Languages</span>
                   <div className="flex gap-2 justify-end">
                      <span className="px-2 py-1 text-xs bg-foreground/10 rounded">English</span>
                      <span className="px-2 py-1 text-xs bg-foreground/10 rounded">Marathi</span>
                      <span className="px-2 py-1 text-xs bg-foreground/10 rounded">Hindi</span>
                   </div>
                 </li>
                 <li className="flex justify-between pt-2">
                   <span className="font-medium">Availability</span>
                   <span className="text-green-500 font-medium">Open for roles</span>
                 </li>
               </ul>
             </section>

          </div>
        </div>

      </div>
    </div>
  );
}
