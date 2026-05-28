import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiFlutter, SiDart, SiFirebase, SiCloudinary } from 'react-icons/si';
import { Network, Layers } from 'lucide-react';

type TagDef = { label: string; icon: React.ElementType; color: string };

type Project = {
  title: string;
  description: string;
  tags: TagDef[];
  gradient: string;
  image?: string;
  githubLink: string;
  demoLink: string;
};

const projects: Project[] = [
  {
    title: "Food Delivery App",
    description:
      "A full-featured food delivery application built with Flutter using MVVM architecture and Riverpod for state management. Integrated REST APIs for dynamic data and optimized UI performance for a seamless user experience.",
    tags: [
      { label: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
      { label: "Dart", icon: SiDart, color: "text-[#0175C2]" },
      { label: "Riverpod", icon: Layers, color: "text-[#06B6D4]" },
      { label: "REST API", icon: Network, color: "text-primary" },
    ],
    gradient: "from-blue-600 to-cyan-500",
    image: "/food-app-preview.png",
    githubLink: "https://github.com/AhmedRabea4458/FoodApp",
    demoLink: "https://www.linkedin.com/posts/ahmedrabea886_flutter-riverpod-mvvm-activity-7414607003710627840-t7WT",
  },
  {
    title: "E-commerce App",
    description:
      "A scalable e-commerce mobile application with role-based functionality built using Flutter and Firebase. Implemented state management with Bloc/Cubit and structured the codebase using clean architecture patterns for long-term maintainability.",
    tags: [
      { label: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
      { label: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
      { label: "Firestore", icon: SiFirebase, color: "text-[#FFA000]" },
      { label: "Bloc/Cubit", icon: Layers, color: "text-[#7C3AED]" },
    ],
    gradient: "from-violet-600 to-fuchsia-500",
    image: "/ecommerce-app-preview.png",
    githubLink: "https://github.com/AhmedRabea4458/Ecommerce_app",
    demoLink: "https://www.linkedin.com/posts/ahmedrabea886_flutter-ecommerce-mobiledevelopment-activity-7407539410470285312-3d12",
  },
  {
    title: "Radiology & Laboratory Management System",
    description:
      "A realtime hospital workflow management system built with Flutter and Firebase for handling radiology and laboratory operations between patients, doctors, and admins.",
    tags: [
      { label: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
      { label: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
      { label: "Firestore", icon: SiFirebase, color: "text-[#FFA000]" },
      { label: "Cubit", icon: Layers, color: "text-[#7C3AED]" },
      { label: "Clean Architecture", icon: Layers, color: "text-[#06B6D4]" },
      { label: "Cloudinary", icon: SiCloudinary, color: "text-[#3448C5]" },
    ],
    gradient: "from-teal-600 to-emerald-500",
    image: "/radiology-app-preview.png",
    githubLink: "https://github.com/tahtawy1/radiology_and_lab_app",
    demoLink: "https://www.linkedin.com/posts/ahmedrabea886_flutter-firebase-cleanarchitecture-ugcPost-7462662812176310272-Krsr/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFtq-RwBLyNLnBFzk7ZmWa37XXrEdyqxZiI",
  },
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
          <p className="text-muted-foreground mt-6 max-w-2xl">
            Real-world applications built with clean code, scalable architecture, and attention to user experience.
          </p>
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
              <div className={`h-56 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
                  </>
                )}
                <h3 className="absolute bottom-5 left-6 text-2xl font-bold font-display text-white drop-shadow-lg">
                  {project.title}
                </h3>
              </div>

              <div className="p-8 flex flex-col grow">
                <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/80"
                    >
                      <tag.icon size={12} className={tag.color} />
                      {tag.label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-2">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`btn-github-${idx}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 hover:border-white/40 transition-all duration-200 font-medium text-sm hover:-translate-y-0.5"
                  >
                    <Github size={16} /> View on GitHub
                  </a>
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`btn-demo-${idx}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-0 transition-all duration-200 font-medium text-sm hover:-translate-y-0.5 shadow-lg shadow-primary/20"
                  >
                    <ExternalLink size={16} /> View Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
