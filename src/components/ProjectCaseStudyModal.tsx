import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import DeviceMockup from '@/components/DeviceMockup';
import type { Project } from '@/data/projects';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProjectCaseStudyModal({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-white/10 text-foreground p-0">
        <DeviceMockup
          screenshots={project.screenshots}
          title={project.title}
          architecture={project.architecture}
          gradient={project.gradient}
        />

        <div className="p-6 space-y-5">
          <DialogHeader>
            {project.architecture && (
              <p className="text-xs font-mono text-primary tracking-wide">
                {project.architecture}
              </p>
            )}
            <DialogTitle className="text-2xl font-display text-white">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-sm sm:text-base leading-relaxed pt-1">
              {project.caseStudy?.overview ?? project.description}
            </DialogDescription>
          </DialogHeader>

          {project.caseStudy?.architectureNotes && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
                Architecture
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.caseStudy.architectureNotes}
              </p>
            </div>
          )}

          {project.caseStudy?.roles && project.caseStudy.roles.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                Supported Roles
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.caseStudy.roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 border border-primary/25 text-primary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.caseStudy?.features && project.caseStudy.features.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                Key Features
              </h4>
              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc list-inside">
                {project.caseStudy.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.technologies.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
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
            </div>
          )}

          {(project.repositoryUrl || project.demoUrl) && (
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/10">
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors font-medium text-sm"
                >
                  <Github size={16} /> View on GitHub
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white transition-opacity font-medium text-sm"
                >
                  <ExternalLink size={16} /> {project.demoLabel ?? 'View Demo'}
                </a>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
