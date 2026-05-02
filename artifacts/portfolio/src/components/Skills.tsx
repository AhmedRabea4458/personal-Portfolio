import React from 'react';
import { motion } from 'framer-motion';
import { Network } from 'lucide-react';
import { SiFlutter, SiDart, SiFirebase, SiGit, SiGithub, SiFigma } from 'react-icons/si';

const skills = [
  { name: 'Flutter', icon: SiFlutter, level: 'Advanced', percent: 90, color: 'text-[#02569B]', bg: 'bg-[#02569B]' },
  { name: 'Dart', icon: SiDart, level: 'Advanced', percent: 85, color: 'text-[#0175C2]', bg: 'bg-[#0175C2]' },
  { name: 'Firebase', icon: SiFirebase, level: 'Intermediate', percent: 75, color: 'text-[#FFCA28]', bg: 'bg-[#FFCA28]' },
  { name: 'REST APIs', icon: Network, level: 'Intermediate', percent: 80, color: 'text-primary', bg: 'bg-primary' },
  { name: 'Git & GitHub', icon: SiGithub, level: 'Intermediate', percent: 70, color: 'text-white', bg: 'bg-white' },
  { name: 'UI/UX Basics', icon: SiFigma, level: 'Beginner', percent: 50, color: 'text-[#F24E1E]', bg: 'bg-[#F24E1E]' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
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

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(100,100,255,0.3)]"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-110 transition-transform">
                  <skill.icon size={24} className={skill.color} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                  <span className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded-md">{skill.level}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground group-hover:text-white transition-colors">Proficiency</span>
                  <span className="text-white font-medium">{skill.percent}%</span>
                </div>
                <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                    className={`h-full ${skill.bg} shadow-[0_0_10px_rgba(255,255,255,0.5)] rounded-full`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
