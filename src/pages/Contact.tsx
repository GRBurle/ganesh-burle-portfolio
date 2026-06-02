import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Github, Linkedin, Twitter, MessageCircle, ArrowRight } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Mock submission flow
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hi Ganesh, I would like to discuss a project with you.');
    window.open(`https://wa.me/917843026056?text=${text}`, '_blank');
  };

  return (
    <div className="w-full pt-12 pb-24 relative">
      {/* Background decorations */}
      <div className="fixed top-1/4 right-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen"></div>
      <div className="fixed bottom-1/4 left-[5%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <section className="mb-20 text-center max-w-3xl mx-auto">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter"
           >
             Get In <span className="text-primary">Touch</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-xl text-foreground/70 leading-relaxed"
           >
             Ready to start your next premium digital project? Let's talk about how I can help you achieve your goals.
           </motion.p>
        </section>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10"
        >
          
          {/* Social / Direct Connect column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-6">
            
            {/* Email Card */}
            <a href="mailto:ganeshburle57@gmail.com" className="p-8 md:p-12 rounded-[2.5rem] glass border border-foreground/10 flex flex-col justify-between group hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden flex-1 shadow-xl hover:shadow-primary/5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-16 relative z-10 w-full">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-foreground/5 text-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-foreground/5 group-hover:scale-110">
                  <Mail size={32} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono tracking-widest uppercase text-foreground/40 group-hover:text-primary transition-colors duration-500 opacity-100">
                    Get in touch
                  </span>
                  <div className="w-12 h-12 rounded-full glass border border-foreground/10 flex items-center justify-center text-foreground/50 group-hover:bg-primary group-hover:border-primary group-hover:text-white group-hover:-rotate-45 transition-all duration-500 shadow-sm">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
              
              <div className="relative z-10 min-w-0">
                <h3 className="text-sm font-mono text-foreground/50 uppercase tracking-widest mb-4 flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Email Me
                </h3>
                <p className="text-xl md:text-2xl font-bold font-heading group-hover:text-primary transition-colors truncate">
                  ganeshburle57@gmail.com
                </p>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-6">
              {/* Call Card */}
              <a href="tel:+917843026056" className="p-8 rounded-[2rem] glass border border-foreground/10 flex flex-col group hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 shadow-lg">
                <div className="w-12 h-12 rounded-full bg-foreground/5 text-foreground flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-mono text-foreground/50 uppercase tracking-widest mb-2">Call</h3>
                  <p className="font-bold font-heading group-hover:text-primary transition-colors break-all">+91 78430 26056</p>
                </div>
              </a>

              {/* WhatsApp Card */}
              <button onClick={handleWhatsApp} className="p-8 rounded-[2rem] glass border border-[#25D366]/20 bg-[#25D366]/5 flex flex-col group hover:border-[#25D366]/50 hover:bg-[#25D366]/10 transition-all duration-500 hover:-translate-y-1 text-left shadow-lg">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center mb-6 group-hover:bg-[#25D366] group-hover:text-white transition-colors shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-mono text-[#25D366]/70 uppercase tracking-widest mb-2">WhatsApp</h3>
                  <p className="font-bold font-heading text-[#25D366]">Chat now</p>
                </div>
              </button>
            </div>

            {/* Location Card */}
            <div className="p-8 rounded-[2rem] glass border border-foreground/10 flex items-center gap-6 group hover:border-primary/40 transition-all duration-500 shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center shrink-0 border border-foreground/5 z-10 group-hover:scale-110 transition-transform duration-500">
                <MapPin size={24} className="text-foreground/70 group-hover:text-primary transition-colors" />
              </div>
              <div className="z-10 bg-background/50 md:bg-transparent p-2 md:p-0 rounded-lg">
                <h3 className="text-xs font-mono text-foreground/50 uppercase tracking-widest mb-1">Based in</h3>
                <p className="font-bold font-heading text-lg">Pune, India</p>
              </div>
            </div>
          </div>

          {/* Form Column (Right) */}
          <div className="lg:col-span-7 flex">
             <div className="w-full p-8 md:p-12 lg:p-16 rounded-[2.5rem] glass border border-foreground/10 relative overflow-hidden shadow-2xl flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-bl-[100%] w-2/3 h-2/3 blur-[120px] z-0 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 p-32 bg-blue-500/5 rounded-tr-[100%] w-1/2 h-1/2 blur-[100px] z-0 pointer-events-none"></div>
                
                <div className="relative z-10 mb-12">
                  <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 tracking-tight">Send a Message</h2>
                  <p className="text-foreground/60 font-light text-lg">Fill out the form below and I'll get back to you within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-8 flex-grow">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-3 group">
                        <label htmlFor="name" className="text-xs font-mono tracking-widest uppercase text-foreground/50 group-focus-within:text-primary transition-colors ml-2 block">Your Name</label>
                        <input 
                           id="name"
                           type="text" 
                           required
                           value={formData.name}
                           onChange={(e) => setFormData({...formData, name: e.target.value})}
                           className="w-full px-6 py-4 rounded-2xl bg-foreground/5 border border-foreground/10 focus:border-primary focus:bg-foreground/[0.02] outline-none transition-all placeholder:text-foreground/30 text-lg md:text-xl font-medium focus:ring-4 focus:ring-primary/10 shadow-inner"
                           placeholder="John Doe"
                        />
                     </div>
                     <div className="space-y-3 group">
                        <label htmlFor="email" className="text-xs font-mono tracking-widest uppercase text-foreground/50 group-focus-within:text-primary transition-colors ml-2 block">Email Address</label>
                        <input 
                           id="email"
                           type="email" 
                           required
                           value={formData.email}
                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                           className="w-full px-6 py-4 rounded-2xl bg-foreground/5 border border-foreground/10 focus:border-primary focus:bg-foreground/[0.02] outline-none transition-all placeholder:text-foreground/30 text-lg md:text-xl font-medium focus:ring-4 focus:ring-primary/10 shadow-inner"
                           placeholder="john@example.com"
                        />
                     </div>
                   </div>

                   <div className="space-y-3 group flex-grow">
                      <label htmlFor="message" className="text-xs font-mono tracking-widest uppercase text-foreground/50 group-focus-within:text-primary transition-colors ml-2 block">Your Message</label>
                      <textarea 
                         id="message"
                         required
                         rows={4}
                         value={formData.message}
                         onChange={(e) => setFormData({...formData, message: e.target.value})}
                         className="w-full h-full min-h-[160px] px-6 py-5 rounded-2xl bg-foreground/5 border border-foreground/10 focus:border-primary focus:bg-foreground/[0.02] outline-none transition-all resize-none placeholder:text-foreground/30 text-lg md:text-xl font-medium focus:ring-4 focus:ring-primary/10 shadow-inner"
                         placeholder="Tell me about your project..."
                      ></textarea>
                   </div>

                   <button 
                     type="submit"
                     disabled={status !== 'idle'}
                     className={`w-full py-6 mt-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all text-lg tracking-wide ${
                       status === 'success' 
                         ? 'bg-green-500 text-white shadow-[0_0_40px_rgba(34,197,94,0.4)]' 
                         : 'bg-foreground text-background hover:bg-primary hover:text-primary-foreground hover:scale-[1.02] shadow-xl hover:shadow-primary/25'
                     }`}
                   >
                      {status === 'idle' && <><Send size={20} /> Send Message</>}
                      {status === 'submitting' && (
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
                          Sending...
                        </div>
                      )}
                      {status === 'success' && 'Message Sent Successfully!'}
                   </button>
                </form>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
