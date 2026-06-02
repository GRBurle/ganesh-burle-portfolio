import { motion } from 'framer-motion';
import { ArrowRight, Code2, MonitorSmartphone, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects, services, experience } from '../data';
import { cn } from '../lib/utils';

export function Home() {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        
        {/* Floating particles background placeholder */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: Math.random()
              }}
              animate={{
                y: [null, Math.random() * -500],
                opacity: [null, 0]
              }}
              transition={{
                duration: 5 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-primary font-mono font-medium tracking-wider mb-4 uppercase"
            >
              Welcome to my portfolio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold font-heading tracking-tighter mb-6 leading-tight"
            >
              Hi, I'm <br />
              <span className="text-gradient">Ganesh Burle</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl font-medium text-foreground/80 mb-6 flex flex-wrap gap-2 items-center"
            >
              <span>I'm a</span>
              <span className="text-primary border-b-2 border-primary border-dashed">Senior Web Designer</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
            >
              Creative and detail-oriented frontend developer focused on building premium modern digital experiences with clean UI, responsive layouts, smooth interactions, and scalable frontend architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform flex items-center gap-2"
              >
                View Projects <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full border border-foreground/20 hover:bg-foreground/5 hover:border-foreground/40 font-medium transition-all"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[500px]"
          >
            {/* Abstract 3D composition placeholder using CSS */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 rounded-full bg-primary/20 blur-3xl absolute animate-pulse"></div>
              
              {/* Floating UI Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 glass p-4 rounded-xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500"><Code2 size={20} /></div>
                  <div>
                    <p className="text-sm font-bold">React Developer</p>
                    <p className="text-xs text-foreground/50">5+ Years Exp.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-0 glass p-4 rounded-xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500"><MonitorSmartphone size={20} /></div>
                  <div>
                    <p className="text-sm font-bold">UI/UX Design</p>
                    <p className="text-xs text-foreground/50">Pixel Perfect</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Central element */}
              <div className="w-64 h-64 rounded-3xl border border-primary/30 rotate-12 relative overflow-hidden backdrop-blur-md bg-background/30 flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                 <Layers size={80} className="text-primary opacity-50" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW SECTION */}
      <section className="py-24 bg-foreground/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
               <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Redefining Digital <br/><span className="text-primary">Experiences</span></h2>
               <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                 Creative and detail-oriented Senior Web Designer with experience in designing responsive, user-friendly websites and scalable frontend interfaces.
               </p>
               
               <div className="grid grid-cols-2 gap-6 mb-10">
                 <div className="p-6 glass rounded-2xl border-l-4 border-l-primary">
                    <h4 className="text-4xl font-bold font-heading mb-2">5+</h4>
                    <p className="text-sm text-foreground/60 uppercase tracking-wider font-medium">Years Experience</p>
                 </div>
                 <div className="p-6 glass rounded-2xl border-l-4 border-l-purple-500">
                    <h4 className="text-4xl font-bold font-heading mb-2">30+</h4>
                    <p className="text-sm text-foreground/60 uppercase tracking-wider font-medium">Projects Completed</p>
                 </div>
               </div>

               <Link to="/about" className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4">
                 Explore About Page <ArrowRight size={18} />
               </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden glass aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center p-8"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5"></div>
               {/* Abstract decorative element representing design focus */}
               <div className="relative w-full h-full border border-foreground/10 rounded-2xl overflow-hidden flex flex-col">
                  <div className="h-10 border-b border-foreground/10 flex items-center px-4 gap-2 bg-background/50">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-grow p-6 flex flex-col gap-4 bg-background/20 relative">
                     <div className="w-1/3 h-8 bg-foreground/10 rounded-lg animate-pulse"></div>
                     <div className="w-full h-32 bg-foreground/5 rounded-xl"></div>
                     <div className="flex gap-4">
                       <div className="w-1/2 h-20 bg-foreground/5 rounded-xl"></div>
                       <div className="w-1/2 h-20 bg-foreground/5 rounded-xl"></div>
                     </div>
                     <div className="absolute bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/20">
                        UI Design Focus
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SECTION */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Featured <span className="text-primary">Work</span></h2>
              <p className="text-foreground/60 text-lg max-w-xl">Curated selection of premium web projects focusing on intuitive design, performant architecture, and modern aesthetics.</p>
            </div>
            <Link to="/projects" className="px-6 py-3 rounded-full border border-foreground/20 hover:bg-foreground/5 transition-all hidden md:block">
              View All Projects
            </Link>
          </div>

          <div className="space-y-24">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={cn(
                  "flex flex-col lg:flex-row gap-12 items-center",
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                )}
              >
                <Link to={`/projects/${project.id}`} className="w-full lg:w-3/5 group cursor-pointer block">
                  <div className="relative rounded-2xl overflow-hidden glass aspect-video border border-transparent group-hover:border-primary/50 transition-colors duration-500">
                    <div className="absolute inset-0 bg-foreground/5 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:-translate-y-4 transition-transform duration-[5s] ease-linear"
                    />
                    <div className="absolute bottom-4 right-4 z-20 flex gap-2">
                       {project.techStack.slice(0,2).map(t => (
                         <span key={t} className="px-3 py-1 bg-background/80 backdrop-blur-md text-xs font-semibold rounded-full border border-foreground/10">{t}</span>
                       ))}
                    </div>
                  </div>
                </Link>

                <div className="w-full lg:w-2/5 flex flex-col justify-center">
                  <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4">{project.category}</span>
                  <h3 className="text-3xl font-bold font-heading mb-6">{project.title}</h3>
                  <p className="text-foreground/70 mb-8 leading-relaxed text-lg">{project.description}</p>
                  
                  <ul className="space-y-3 mb-10">
                    {project.features.slice(0,3).map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground/80">
                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                           <ArrowRight size={14} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a 
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-foreground text-background font-medium hover:scale-105 transition-transform max-w-max"
                  >
                    View Live Site
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center md:hidden">
            <Link to="/projects" className="px-6 py-3 rounded-full border border-foreground/20 hover:bg-foreground/5 transition-all inline-block w-full">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW SECTION */}
      <section className="py-24 bg-foreground/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Premium <span className="text-primary">Services</span></h2>
             <p className="text-foreground/60 text-lg max-w-2xl mx-auto">Specialized in delivering high-end frontend solutions and user-centric designs that elevate brand presence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {services.slice(0,6).map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-8 rounded-3xl glass hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {/* Dynamic icon mapping is hard without exact lucide imports, using Code2 as fallback if name doesn't match */}
                  <Code2 size={24} /> 
                </div>
                <h3 className="text-xl font-bold font-heading mb-4">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground transition-colors">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-primary/5"></div>
         <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-bold font-heading mb-8 leading-tight">
               Let's Build Something <br/><span className="text-gradient">Premium Together</span>
            </h2>
            <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto">
               Available for freelance opportunities and full-time roles. Let's discuss how my expertise can add value to your next project.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Link to="/contact" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-primary/25">
                 Start a Project
               </Link>
               <a href="mailto:ganeshburle57@gmail.com" className="px-8 py-4 rounded-full glass font-bold text-lg hover:bg-foreground/5 transition-colors border border-foreground/10">
                 ganeshburle57@gmail.com
               </a>
            </div>
         </div>
      </section>
    </div>
  );
}
