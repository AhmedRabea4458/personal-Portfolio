import React from 'react';
import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 glass-nav mt-auto">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <a href="#home" className="text-2xl font-bold font-display text-white tracking-tighter block mb-2">
            AR<span className="text-primary">.</span>
          </a>
          <p className="text-muted-foreground text-sm">
            Ahmed Rabea — Flutter Developer
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex gap-4 mb-4">
            <a 
              href="https://github.com/AhmedRabea4458" 
              target="_blank" 
              rel="noreferrer"
              className="text-muted-foreground hover:text-white transition-colors hover:scale-110 transform duration-200"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/ahmedrabea886/" 
              target="_blank" 
              rel="noreferrer"
              className="text-muted-foreground hover:text-white transition-colors hover:scale-110 transform duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            Built with Flutter passion and React
          </p>
        </div>

        <div className="text-center md:text-right text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Ahmed Rabea.</p>
          <p>All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
