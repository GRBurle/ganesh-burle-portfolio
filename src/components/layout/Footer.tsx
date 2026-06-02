import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full relative overflow-hidden bg-foreground/[0.03] border-t border-foreground/[0.08] backdrop-blur-2xl rounded-t-[2.5rem] pt-16 pb-8 mt-12">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold font-heading tracking-tighter block mb-6">
              Ganesh Burle<span className="text-primary text-3xl leading-none">.</span>
            </Link>
            <p className="text-foreground/70 max-w-sm mb-8 leading-relaxed text-base font-light">
              Premium web designer and frontend developer focused on crafting immersive digital experiences through clean architecture and intuitive UI.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Mail, href: 'mailto:ganeshburle57@gmail.com' }
              ].map((Social, i) => (
                <a
                  key={i}
                  href={Social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-foreground/5 text-foreground/80 hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300"
                >
                  <Social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 font-heading tracking-wide">Quick Links</h4>
            <ul className="space-y-4 font-light">
              {['About', 'Projects', 'Services', 'Experience'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-foreground/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 font-heading tracking-wide">Contact</h4>
            <ul className="space-y-4 font-light text-foreground/60">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>Pune, Maharashtra, India</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>+91 78430 26056</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>ganeshburle57@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-foreground/10">
          <p className="text-sm text-foreground/50 font-light mb-4 md:mb-0">
            © {new Date().getFullYear()} Ganesh Burle. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-foreground/5 text-foreground/80 hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 group shadow-sm"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
