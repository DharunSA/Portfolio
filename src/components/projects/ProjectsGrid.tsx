import type { Project } from '@/data/projects';
import { StaggerList, StaggerItem } from '@/components/ui/MotionPrimitives';
import PlainProjectCard from './PlainProjectCard';

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <StaggerList staggerDelay={0.065} className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-4">
      {projects.map((project) => (
        <StaggerItem key={project.id}>
          <PlainProjectCard project={project} />
        </StaggerItem>
      ))}
    </StaggerList>
  );
}
