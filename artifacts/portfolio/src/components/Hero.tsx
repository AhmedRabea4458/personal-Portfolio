import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowRight, Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SiFlutter, SiFirebase, SiDart } from 'react-icons/si';
// @ts-ignore
import profileImg from '@assets/image_1777716264611.png';

const titles = ["Flutter Developer", "Mobile App Engineer", "CS Student", "Firebase Enthusiast"];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      if (displayText.length === 0) {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
        timeout = setTimeout(() => {}, 500); // pause before typing new
      } else {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.substring(0, displayText.length - 1));
        }, 50);
      }
    } else {
      if (displayText.length === currentTitle.length) {
        timeout = setTimeout(() => setIsDeleting(true), 2000); // pause before deleting
      } else {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.substring(0, displayText.length + 1));
        }, 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const handleScrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-float opacity-50"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium tracking-wide">
              Welcome to my portfolio
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight text-white">
              Hi, I'm <br />
              <span className="text-gradient">Ahmed Rabea</span>
            </h1>
            
            <div className="h-10 sm:h-12 flex items-center">
              <h2 className="text-2xl sm:text-3xl font-medium text-muted-foreground">
                I'm a <span className="text-white border-r-2 border-primary pr-1 animate-pulse">{displayText}</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Building cross-platform mobile apps that users love. Specializing in high-performance applications with clean architecture and beautiful UI.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Button 
                onClick={() => handleScrollTo('#projects')}
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-0"
                data-testid="btn-view-projects"
              >
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                onClick={() => handleScrollTo('#contact')}
                variant="outline" 
                size="lg"
                className="border-white/20 text-white hover:bg-white/10"
                data-testid="btn-contact-me"
              >
                Contact Me
              </Button>
              <a
                href="/AhmedRabea_CV.pdf"
                target="_blank"
                rel="noreferrer"
                download="AhmedRabea_CV.pdf"
                data-testid="btn-download-cv"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>
            
            <div className="flex items-center gap-4 mt-6">
              <a href="https://github.com/Ahmed-Rabea" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all hover:-translate-y-1">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/ahmed-rabea" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all hover:-translate-y-1">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>
          
          {/* Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 border-gradient animate-pulse-glow">
              <div className="absolute inset-0 rounded-full overflow-hidden bg-card">
                <img 
                  src={profileImg} 
                  alt="Ahmed Rabea" 
                  className="w-full h-full object-cover object-center mix-blend-luminosity opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay"></div>
              </div>
              
              {/* Floating Badges */}
              <motion.div 
                animate={{ y: [0, -15, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-6 w-14 h-14 glass-card rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl"
              >
                <SiFlutter size={28} className="text-[#02569B]" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 15, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -left-2 w-12 h-12 glass-card rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl"
              >
                <SiDart size={24} className="text-[#0175C2]" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-1/2 -right-8 w-16 h-16 glass-card rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl"
              >
                <SiFirebase size={32} className="text-[#FFCA28]" />
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
