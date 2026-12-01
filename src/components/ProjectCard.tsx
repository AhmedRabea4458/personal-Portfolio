import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Github } from 'lucide-react';
import DeviceMockup from '@/components/DeviceMockup';
import type { Project, ProjectStatus } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: 'default' | 'featured';
  onOpenCaseStudy?: (project: Project) => void;
}

const statusConfig: Record<ProjectStatus, { label: string; className: string }> = {
  completed: {
    label: 'Completed',
    className: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  },
  planned: {
    label: 'Planned',
    className: 'bg-white/5 text-muted-foreground border-white/15',
  },
};

export default function ProjectCard({
  project,
  index,
  variant = 'default',
  onOpenCaseStudy,
}: ProjectCardProps) {
  const isFeatured = variant === 'featured';
  const status = statusConfig[project.status];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.15, 0.45) }}
      className={`glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-500 group flex flex-col h-full ${
        isFeatured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div className={isFeatured ? 'lg:col-span-6 lg:border-r lg:border-white/10' : ''}>
        <DeviceMockup
          screenshots={project.screenshots}
          title={project.title}
          architecture={project.architecture}
          gradient={project.gradient}
          className={isFeatured ? 'lg:h-full lg:border-b-0' : ''}
        />
      </div>

      <div className={`p-6 sm:p-8 flex flex-col grow ${isFeatured ? 'lg:col-span-6' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          {project.architecture ? (
            <span className="text-xs font-mono text-primary tracking-wide">
              {project.architecture}
            </span>
          ) : (
            <span />
          )}
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.className}`}
          >
            {status.label}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-3">
          {project.title}
        </h3>

        <p className="text-muted-foreground mb-6 leading-relaxed flex-grow text-sm sm:text-base">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech.label}
                className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/80"
              >
                {tech.icon && <tech.icon size={12} className={tech.color} />}
                {tech.label}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-auto pt-2">
          {project.caseStudy && onOpenCaseStudy && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              data-testid={`btn-case-study-${project.id}`}
              className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 hover:border-white/40 transition-all duration-200 font-medium text-sm hover:-translate-y-0.5"
            >
              <FileText size={16} /> Details
            </button>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              data-testid={`btn-github-${project.id}`}
              className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 hover:border-white/40 transition-all duration-200 font-medium text-sm hover:-translate-y-0.5"
            >
              <Github size={16} /> GitHub
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              data-testid={`btn-demo-${project.id}`}
              className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-0 transition-all duration-200 font-medium text-sm hover:-translate-y-0.5 shadow-lg shadow-primary/20"
            >
              <ExternalLink size={16} /> {project.demoLabel ?? 'View Demo'}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
