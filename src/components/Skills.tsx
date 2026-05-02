import React from 'react';
import { motion } from 'framer-motion';
import { Network, Wrench } from 'lucide-react';
import {
  SiFlutter, SiDart, SiFirebase, SiGit, SiGithub,
  SiPython, SiPostman, SiVscodium, SiCplusplus
} from 'react-icons/si';

type SkillItem = {
  name: string;
  icon: React.ElementType;
  level: string;
  percent: number;
  color: string;
  bg: string;
};

type SkillGroup = {
  category: string;
  skills: SkillItem[];
};

const skillGroups: SkillGroup[] = [
  {
    category: "Mobile Development",
    skills: [
      { name: 'Flutter', icon: SiFlutter, level: 'Advanced', percent: 90, color: 'text-[#02569B]', bg: 'bg-[#02569B]' },
      { name: 'Dart', icon: SiDart, level: 'Advanced', percent: 88, color: 'text-[#0175C2]', bg: 'bg-[#0175C2]' },
    ]
  },
  {
    category: "Backend & Services",
    skills: [
      { name: 'Firebase', icon: SiFirebase, level: 'Intermediate', percent: 78, color: 'text-[#FFCA28]', bg: 'bg-[#FFCA28]' },
      { name: 'REST APIs', icon: Network, level: 'Intermediate', percent: 80, color: 'text-primary', bg: 'bg-primary' },
    ]
  },
  {
    category: "State Management",
    skills: [
      { name: 'Cubit / Bloc', icon: SiFlutter, level: 'Intermediate', percent: 75, color: 'text-[#7C3AED]', bg: 'bg-[#7C3AED]' },
      { name: 'Riverpod', icon: SiFlutter, level: 'Intermediate', percent: 72, color: 'text-[#06B6D4]', bg: 'bg-[#06B6D4]' },
    ]
  },
  {
    category: "Programming",
    skills: [
      { name: 'Python', icon: SiPython, level: 'Intermediate', percent: 70, color: 'text-[#3776AB]', bg: 'bg-[#3776AB]' },
      { name: 'C++', icon: SiCplusplus, level: 'Intermediate', percent: 65, color: 'text-[#00599C]', bg: 'bg-[#00599C]' },
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: 'Git & GitHub', icon: SiGithub, level: 'Intermediate', percent: 78, color: 'text-white', bg: 'bg-white' },
      { name: 'Postman', icon: SiPostman, level: 'Intermediate', percent: 72, color: 'text-[#FF6C37]', bg: 'bg-[#FF6C37]' },
    ]
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Technical Skills
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            My toolkit for building modern mobile applications. Always learning, always building.
          </p>
        </motion.div>

        <div className="space-y-10">
          {skillGroups.map((group, gIdx) => (
            <div key={gIdx}>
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
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {group.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="glass-card rounded-2xl p-5 border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(100,100,255,0.3)]"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-background/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-110 transition-transform">
                        <skill.icon size={20} className={skill.color} />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white">{skill.name}</h4>
                        <span className="text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded-md">{skill.level}</span>
                      </div>
                      <span className="ml-auto text-white font-medium text-sm">{skill.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                        className={`h-full ${skill.bg} rounded-full`}
                      />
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
