import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: "WiFi Usage Tracker",
    description: "A mobile application that monitors and analyzes WiFi data consumption in real-time, giving users detailed insights into their network usage patterns.",
    tags: ["Flutter", "Dart", "Provider", "Android"],
    gradient: "from-blue-600 to-cyan-500",
    demoLink: "#",
    githubLink: "#"
  },
  {
    title: "Chat App",
    description: "A real-time messaging application with user authentication, private chats, and live updates — built with Flutter and Firebase.",
    tags: ["Flutter", "Firebase", "Firestore", "Auth"],
    gradient: "from-violet-600 to-fuchsia-500",
    demoLink: "#",
    githubLink: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Featured Projects
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-500 group flex flex-col h-full"
            >
              {/* Project Header Banner */}
              <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
                
                {/* Decorative floating elements in header */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
                
                <h3 className="absolute bottom-6 left-6 text-3xl font-bold font-display text-white drop-shadow-md">
                  {project.title}
                </h3>
              </div>
              
              {/* Project Content */}
              <div className="p-8 flex flex-col grow">
                <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-auto">
                  <Button 
                    className="flex-1 bg-white/10 hover:bg-primary/20 text-white border border-white/10 hover:border-primary/50 transition-colors"
                    data-testid={`btn-demo-${idx}`}
                  >
                    <ExternalLink size={16} className="mr-2" /> View Demo
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 bg-transparent border-white/20 text-white hover:bg-white/5"
                    data-testid={`btn-github-${idx}`}
                  >
                    <Github size={16} className="mr-2" /> GitHub
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
