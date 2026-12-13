import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectById } from '@/data/projects';
import { getProjectCaseStudy } from '@/data/caseStudy';
import { CaseStudyView } from '@/components/casestudy/CaseStudyView';

export default function ProjectCaseStudyPage() {
  const { id } = useParams<{ id: string }>();
  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-light font-instrumentserif text-text-primary mb-3">
          Project Not Found
        </h1>
        <p className="text-sm text-text-muted font-instrumentsans mb-6">
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border-2 border-border-primary bg-bg-elevated/30 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-hover-tint transition-all font-instrumentsans"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-bg-primary text-text-primary">
      <CaseStudyView caseStudy={getProjectCaseStudy(project)} />
    </section>
  );
}
