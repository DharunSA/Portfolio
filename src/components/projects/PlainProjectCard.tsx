import { ExternalLink, GitBranch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Project } from '@/data/projects';
import { IOS_SPRING } from '@/components/ui/MotionPrimitives';
import TechAccordion from './TechAccordion';

interface PlainProjectCardProps {
  project: Project;
}

function formatProjectDate(dateStr?: string | null): string {
  if (!dateStr) return 'Present';
  const d = new Date(dateStr + '-01');
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export default function PlainProjectCard({ project }: PlainProjectCardProps) {
  const navigate = useNavigate();
  const isGhPlaceholder = !project.links.github || project.links.github.startsWith('[');
  const cardImage = project.mockupImage || project.bannerImage;

  const openProjectDetail = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={IOS_SPRING}
      className="group/card cursor-pointer max-w-2xl p-2 pb-3 -m-4 border-2
                 shadow-[inset_0px_0px_2px_2px_rgba(0,0,0,0.08)]
                 dark:shadow-[inset_0px_0px_4px_4px_rgba(255,255,255,0.04)]
                 border-border-primary rounded-md bg-bg-primary
                 hover:bg-bg-elevated/50 hover:border-border-accent/60 transition-colors duration-200 flex flex-col"
      onClick={openProjectDetail}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProjectDetail();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View case study for ${project.title}`}
    >
      {/* Thumbnail */}
      <div className="aspect-[4/3] w-full rounded-md overflow-hidden relative mb-4 bg-bg-elevated border border-border-primary/30">
        {cardImage ? (
          <img
            src={cardImage}
            alt={project.title}
            className="w-full h-full object-cover group-hover/card:scale-[1.03] transition-transform duration-500 ease-ios"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-bg-elevated to-bg-badge/20">
            <span className="text-xs font-mono text-text-muted mb-1.5">{project.numberId}</span>
            <span className="text-base font-instrumentserif text-text-primary leading-snug">
              {project.title}
            </span>
            <span className="text-xs text-text-muted mt-1.5 font-instrumentsans">
              View Case Study →
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-1 px-0.5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xl font-light text-text-primary group-hover/card:text-text-secondary transition-colors font-instrumentsans truncate">
            {project.title}
          </h3>
          <div className="flex items-center gap-3 shrink-0">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Live Demo"
                className="group/tip relative text-text-muted hover:text-text-primary transition-colors"
              >
                <ExternalLink size={16} />
                <span className="absolute font-semibold bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-0.5 bg-white text-slate-800 text-[10px] rounded shadow-md opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border border-slate-200 z-50">
                  Live Demo
                  <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-white" />
                  <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-[5px] border-transparent border-t-slate-200 -z-10" />
                </span>
              </a>
            )}
            {!isGhPlaceholder && project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="GitHub Repository"
                className="group/tip relative text-text-muted hover:text-text-primary transition-colors"
              >
                <GitBranch size={16} />
                <span className="absolute font-semibold bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-0.5 bg-white text-slate-800 text-[10px] rounded shadow-md opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border border-slate-200 z-50">
                  GitHub
                  <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-white" />
                  <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-[5px] border-transparent border-t-slate-200 -z-10" />
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-0.5">
          <p className="text-sm text-text-muted font-instrumentsans font-light">
            {formatProjectDate(project.completedDate)}
          </p>
          <TechAccordion tags={project.tags} projectId={project.id} />
        </div>
      </div>
    </motion.div>
  );
}
