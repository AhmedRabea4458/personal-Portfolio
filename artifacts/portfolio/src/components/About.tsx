import React from 'react';
import { motion } from 'framer-motion';
import { SiFlutter, SiFirebase, SiPython } from 'react-icons/si';
import { Layers, GitBranch } from 'lucide-react';

const highlights = [
  {
    icon: SiFlutter,
    label: "Flutter & Dart",
    desc: "Cross-platform mobile apps with clean architecture",
    color: "text-[#02569B]"
  },
  {
    icon: SiFirebase,
    label: "Firebase & REST APIs",
    desc: "Backend integration, Firestore, and dynamic data",
    color: "text-[#FFCA28]"
  },
  {
    icon: Layers,
    label: "State Management",
    desc: "Cubit, Riverpod — structured and scalable",
    color: "text-primary"
  },
  {
    icon: SiPython,
    label: "Python & More",
    desc: "Python, Java, C++ — solid programming foundations",
    color: "text-[#3776AB]"
  }
];

const stats = [
  { value: "5+", label: "Projects Built" },
  { value: "2+", label: "Years Learning" },
  { value: "5+", label: "Technologies" }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            About Me
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a <span className="text-white font-medium">Flutter Developer</span> and Computer Science student specializing in building scalable, high-performance mobile applications using clean architecture principles.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                I have hands-on experience with <span className="text-white font-medium">Firebase</span>, REST APIs, and state management solutions including <span className="text-white font-medium">Cubit</span> and <span className="text-white font-medium">Riverpod</span>. I focus on performance, UI/UX quality, and delivering real-world solutions that are both maintainable and user-friendly.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-bold text-white font-display mb-1">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid gap-5"
          >
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:bg-white/5 transition-colors border border-white/5 hover:border-primary/30 group">
                <div className="w-11 h-11 rounded-xl bg-background/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary/50 transition-colors">
                  <item.icon size={22} className={item.color} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-0.5">{item.label}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
