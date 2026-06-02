import { motion } from 'framer-motion';
import { services } from '../data';
import { CheckCircle2, Workflow, Zap, Code2, MonitorSmartphone, Palette, Layout, Briefcase, Atom } from 'lucide-react';

const iconMap: Record<string, any> = {
  'Code2': Code2,
  'Atom': Atom,
  'MonitorSmartphone': MonitorSmartphone,
  'Palette': Palette,
  'Briefcase': Briefcase,
  'Layout': Layout
};

export function Services() {
  return (
    <div className="w-full pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <section className="mb-20 text-center max-w-3xl mx-auto">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter"
           >
             Premium <span className="text-primary">Capabilities</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-foreground/70 leading-relaxed"
           >
             Delivering end-to-end frontend solutions that combine aesthetic excellence with robust, scalable engineering.
           </motion.p>
        </section>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Code2;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 rounded-3xl glass hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/30"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl z-0"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-foreground/5 text-foreground flex items-center justify-center mb-8 border border-foreground/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-500 shadow-xl shadow-transparent group-hover:shadow-primary/20">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-4">{service.title}</h3>
                  <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/90 transition-colors">{service.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Workflow Section */}
        <section className="glass rounded-[3rem] p-8 md:p-16 border border-foreground/10 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-bl-full w-1/2 h-1/2 blur-3xl"></div>
           
           <div className="relative z-10 text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Development <span className="text-primary">Workflow</span></h2>
             <p className="text-foreground/70 text-lg">A structured approach to delivering premium digital products.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
             {[
               { icon: Palette, title: '1. Discovery & Design', desc: 'Understanding requirements and crafting pixel-perfect UI designs.' },
               { icon: Code2, title: '2. Architecture', desc: 'Planning scalable frontend structure and component hierarchy.' },
               { icon: Zap, title: '3. Development', desc: 'Writing clean, optimized, and responsive code.' },
               { icon: Workflow, title: '4. Delivery', desc: 'Testing, refinement, and seamless production deployment.' }
             ].map((step, i) => (
               <div key={i} className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-background/50 border border-foreground/10 flex items-center justify-center mb-6 relative">
                     <step.icon size={30} className="text-primary" />
                     {i < 3 && <div className="hidden md:block absolute top-1/2 left-full w-full h-[2px] bg-gradient-to-r from-primary/30 to-transparent -translate-y-1/2 ml-4"></div>}
                  </div>
                  <h4 className="text-xl font-bold font-heading mb-3">{step.title}</h4>
                  <p className="text-foreground/60 text-sm leading-relaxed">{step.desc}</p>
               </div>
             ))}
           </div>
        </section>

      </div>
    </div>
  );
}
