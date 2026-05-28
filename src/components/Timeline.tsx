import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Rocket, Users } from 'lucide-react';

const timeline = [
  {
    id: 1,
    title: "Computer Science — Bachelor's Degree",
    date: "2024 – Present",
    company: "University",
    description: "Studying core CS fundamentals including algorithms, data structures, software engineering principles, and object-oriented programming.",
    icon: GraduationCap,
    color: "from-blue-500 to-indigo-500",
    side: "left"
  },
  {
    id: 2,
    title: "Technical Member",
    date: "2025 – Present",
    company: "GDG Minya (Google Developer Groups)",
    description: "Active technical member in GDG Minya, contributing to Flutter workshops, knowledge-sharing sessions, and the local developer community.",
    icon: Rocket,
    color: "from-yellow-400 to-orange-500",
    side: "right"
  },
  {
    id: 3,
    title: "Data Analysis Track",
    date: "2025",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    description: "Completed the Data Analysis track under the Egyptian government's DEPI initiative, gaining practical experience with data processing, analysis, and visualization tools.",
    icon: Users,
    color: "from-emerald-400 to-teal-500",
    side: "left"
  },
  {
    id: 4,
    title: "Flutter Developer — Independent Projects",
    date: "2024 – Present",
    company: "Self-Directed",
    description: "Built production-grade Flutter applications using clean architecture, Cubit/Riverpod state management, Firebase, and REST API integration.",
    icon: Code,
    color: "from-violet-500 to-purple-600",
    side: "right"
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Experience & Education
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent md:-translate-x-1/2 rounded-full"></div>

          <div className="space-y-12 relative z-10">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  item.side === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${item.side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-colors">
                    <span className="inline-block px-3 py-1 mb-3 text-xs font-medium bg-white/10 text-white rounded-full border border-white/10">
                      {item.date}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-1 font-display">{item.title}</h3>
                    <h4 className="text-sm text-primary mb-3">{item.company}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="absolute left-6 md:left-1/2 w-12 h-12 bg-background rounded-full border-4 border-background flex items-center justify-center md:-translate-x-1/2 -translate-x-1/2 mt-6 md:mt-0 shadow-xl z-20">
                  <div className={`w-full h-full rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <item.icon size={20} className="text-white" />
                  </div>
                </div>

                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
