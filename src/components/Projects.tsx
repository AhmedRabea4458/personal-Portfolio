import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import ProjectCaseStudyModal from '@/components/ProjectCaseStudyModal';
import { projects, type Project } from '@/data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProject = projects.find((project) => project.featured);
  const regularProjects = projects.filter(
    (project) => project.id !== featuredProject?.id
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Selected Projects
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl">
            Real-world applications built with clean code, scalable architecture, and attention to user experience.
          </p>
        </motion.div>

        <div className="space-y-8">
          {featuredProject && (
            <ProjectCard
              project={featuredProject}
              index={0}
              variant="featured"
              onOpenCaseStudy={setSelectedProject}
            />
          )}

          {regularProjects.length > 0 && (
            <div className="grid lg:grid-cols-2 gap-8">
              {regularProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={featuredProject ? idx + 1 : idx}
                  onOpenCaseStudy={setSelectedProject}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </section>
  );
}
