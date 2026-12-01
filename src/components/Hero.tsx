import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowRight, Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
const profileImg = '/profile.webp';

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
              <a href="https://github.com/AhmedRabea4458" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all hover:-translate-y-1">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/ahmedrabea886/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all hover:-translate-y-1">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>
          
          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl">
              <img
                src={profileImg}
                alt="Ahmed Rabea"
                className="w-full h-full object-cover object-[50%_25%]"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
