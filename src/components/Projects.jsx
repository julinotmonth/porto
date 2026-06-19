import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import data from '../data/portfolio';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function ProjectCard({ project }) {
  return (
    <motion.div
      variants={fadeUpVariant}
      className={`project-card relative bg-surface border border-border p-8 overflow-hidden ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Oversized faded number */}
      <span
        className="absolute top-4 right-6 font-syne font-extrabold text-8xl leading-none pointer-events-none select-none"
        style={{ color: 'rgba(245,166,35,0.05)' }}
      >
        {project.id}
      </span>

      <div className={`flex flex-col ${project.featured ? 'md:flex-row md:gap-16 md:items-start' : ''}`}>
        {/* Left / main */}
        <div className={`flex-1 ${project.featured ? '' : ''}`}>
          {/* ID label */}
          <span className="font-mono text-xs text-muted mb-3 block tracking-widest">
            Project — {project.id}
          </span>

          {/* Name */}
          <h3
            className="font-syne font-bold text-text mb-4 leading-none"
            style={{ fontSize: project.featured ? 'clamp(28px, 3.5vw, 48px)' : '24px' }}
          >
            {project.name}
          </h3>

          {/* Description */}
          <p className="font-dm text-muted text-base leading-relaxed mb-6 max-w-lg">
            {project.description}
          </p>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs text-muted px-3 py-1 border border-border"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right / links */}
        <div
          className={`flex items-center gap-6 ${
            project.featured ? 'md:flex-col md:items-end md:justify-start md:pt-12 md:min-w-[120px]' : ''
          }`}
        >
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-muted hover:text-accent transition-colors duration-200 group"
            >
              Live
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-sm text-muted hover:text-accent transition-colors duration-200 group"
          >
            GitHub
            <Github size={14} className="group-hover:scale-110 transition-transform duration-200" />
          </a>
        </div>
      </div>

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-6 left-8">
          <span className="font-mono text-xs text-accent border border-accent px-2 py-0.5 tracking-widest">
            FEATURED
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Decorative number */}
      <span
        className="section-num"
        style={{ top: '-20px', left: '-20px', opacity: 0.04 }}
      >
        02
      </span>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono text-xs text-accent tracking-widest uppercase mb-4"
        >
          02 / Selected Work
        </motion.p>

        <motion.h2
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-syne font-extrabold text-text mb-16 leading-none"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
        >
          Things I've Built.
        </motion.h2>

        {/* Projects grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {data.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
