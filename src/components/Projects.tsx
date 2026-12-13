import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';
import { Reveal } from '@/components/ui/MotionPrimitives';
import ProjectsGrid from './projects/ProjectsGrid';

const Projects = () => {
  const featured = getFeaturedProjects().slice(0, 4);

  return (
    <section id="projects" className="w-full flex justify-center items-center px-4 lg:px-0 mb-12">
      <div className="max-w-2xl w-full flex flex-col">
        {/* HEADER */}
        <Reveal className="mb-6">
          <h2 className="text-4xl font-light tracking-tight text-text-primary text-start font-instrumentserif">
            Projects.
          </h2>
        </Reveal>

        {/* 2x2 Featured Project Cards Grid */}
        <ProjectsGrid projects={featured} />

        {/* View All Projects Link */}
        <Reveal delay={0.06} className="mt-12 flex items-center justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border-2 border-border-primary bg-bg-elevated/30 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-hover-tint hover:border-border-accent shadow-[inset_0px_0px_2px_2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0px_0px_4px_4px_rgba(255,255,255,0.04)] active:scale-[0.97] transition-all duration-200 font-instrumentsans"
          >
            <Layers size={16} />
            View All Projects
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
