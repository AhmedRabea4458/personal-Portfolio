import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, TerminalSquare } from 'lucide-react';
import { SiFlutter, SiFirebase, SiPython } from 'react-icons/si';

const highlights = [
  {
    icon: SiFlutter,
    label: "Flutter",
    desc: "Cross-platform mobile & web apps",
    color: "text-[#02569B]"
  },
  {
    icon: SiFirebase,
    label: "Firebase",
    desc: "Backend as a Service integration",
    color: "text-[#FFCA28]"
  },
  {
    icon: SiPython,
    label: "Python",
    desc: "Scripting and backend logic",
    color: "text-[#3776AB]"
  }
];

const stats = [
  { value: "5+", label: "Projects Built" },
  { value: "2+", label: "Years Learning" },
  { value: "3+", label: "Core Technologies" }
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
                I'm a passionate <span className="text-white font-medium">Flutter Developer</span> and Computer Science student focused on building high-quality, cross-platform mobile applications. I specialize in clean architecture, Firebase integration, and REST API consumption — turning ideas into real, user-friendly apps.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                My journey in software development is driven by a deep curiosity for how things work and a desire to create seamless digital experiences. When I'm not coding, I'm exploring new frameworks, refining my UI/UX skills, and contributing to the developer community.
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
            className="grid gap-6"
          >
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:bg-white/5 transition-colors border border-white/5 hover:border-primary/30 group">
                <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary/50 transition-colors">
                  <item.icon size={24} className={item.color} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">{item.label}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
