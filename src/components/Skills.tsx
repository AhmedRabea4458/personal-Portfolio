import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Network } from 'lucide-react';
import {
  SiFlutter,
  SiDart,
  SiFirebase,
  SiGithub,
  SiPython,
  SiPostman,
  SiCplusplus,
} from 'react-icons/si';

type SkillItem = {
  name: string;
  icon: React.ElementType;
  detail: string;
  color: string;
};

type SkillGroup = {
  category: string;
  skills: SkillItem[];
};

const skillGroups: SkillGroup[] = [
  {
    category: 'Mobile Development',
    skills: [
      { name: 'Flutter', icon: SiFlutter, detail: 'Cross-platform mobile UI & clean architecture', color: 'text-[#02569B]' },
      { name: 'Dart', icon: SiDart, detail: 'Core application logic & async streams', color: 'text-[#0175C2]' },
    ],
  },
  {
    category: 'Backend & Services',
    skills: [
      { name: 'Firebase', icon: SiFirebase, detail: 'Authentication & Cloud Firestore', color: 'text-[#FFCA28]' },
      { name: 'REST APIs', icon: Network, detail: 'Dynamic data fetching & JSON integration', color: 'text-primary' },
    ],
  },
  {
    category: 'State Management',
    skills: [
      { name: 'Cubit / Bloc', icon: Layers, detail: 'Predictable event & state flows', color: 'text-[#7C3AED]' },
      { name: 'Riverpod', icon: Layers, detail: 'Modular MVVM state management', color: 'text-[#06B6D4]' },
    ],
  },
  {
    category: 'Programming',
    skills: [
      { name: 'Python', icon: SiPython, detail: 'Problem solving & scripting', color: 'text-[#3776AB]' },
      { name: 'C++', icon: SiCplusplus, detail: 'Data structures & algorithms', color: 'text-[#00599C]' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git & GitHub', icon: SiGithub, detail: 'Version control & collaboration', color: 'text-white' },
      { name: 'Postman', icon: SiPostman, detail: 'API testing & endpoint inspection', color: 'text-[#FF6C37]' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Technical Skills
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Core technologies and tools I use to build and ship Flutter mobile applications.
          </p>
        </motion.div>

        <div className="space-y-10">
          {skillGroups.map((group, gIdx) => (
            <div key={group.category}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gIdx * 0.05 }}
                className="text-sm font-semibold uppercase tracking-widest text-primary mb-4"
              >
                {group.category}
              </motion.h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {group.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="glass-card rounded-2xl p-5 border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-0.5 flex items-center gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-background/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-105 transition-transform">
                      <skill.icon size={22} className={skill.color} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-semibold text-white">{skill.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{skill.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
