import type { Project } from '@/data/projects';
import PlainProjectCard from './PlainProjectCard';

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-4">
      {projects.map((project) => (
        <PlainProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
