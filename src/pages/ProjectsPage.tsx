import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/data/projects';
import { Reveal } from '@/components/ui/MotionPrimitives';
import ProjectsGrid from '@/components/projects/ProjectsGrid';

export default function ProjectsPage() {
  return (
    <section className="w-full flex justify-center items-center py-20 px-4 lg:px-0">
      <div className="max-w-2xl w-full">
        {/* Back link */}
        <Reveal immediate y={8}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-instrumentsans text-text-muted hover:text-text-primary active:scale-[0.97] transition-all mb-8 text-base"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </Reveal>

        <Reveal immediate delay={0.05} className="text-left mb-16">
          <h1 className="text-4xl lg:text-5xl font-medium font-instrumentserif tracking-tight text-text-primary mb-6">
            Projects
          </h1>
          <p className="text-base lg:text-lg text-text-secondary max-w-2xl font-instrumentsans font-light">
            Full-stack products, applied AI systems, and embedded / IoT platforms.
          </p>
        </Reveal>

        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
