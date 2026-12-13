import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Globe, GitBranch, Package } from 'lucide-react';
import type { CaseStudy, CaseStudyLink } from '@/data/caseStudy';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { MermaidDiagram } from './MermaidDiagram';
import { CaseStudyText } from './CaseStudyText';
import { CaseStudyScrollNav, type CaseStudySection } from './CaseStudyScrollNav';

const bulletItemClass =
  'relative pl-5 text-[15px] sm:text-[16px] font-instrumentsans font-light tracking-tight text-text-secondary/80 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-text-muted';

const sectionHeadingClass =
  'text-2xl sm:text-3xl font-light tracking-tight text-text-primary font-instrumentserif';

const CASE_STUDY_SECTIONS: CaseStudySection[] = [
  { id: 'cs-technologies', label: 'Tech' },
  { id: 'cs-overview', label: 'Overview' },
  { id: 'cs-links', label: 'Links' },
  { id: 'cs-details', label: 'Details' },
  { id: 'cs-metrics', label: 'Metrics' },
  { id: 'cs-architecture', label: 'Architecture' },
  { id: 'cs-gallery', label: 'Gallery' },
  { id: 'cs-problem', label: 'Problem' },
  { id: 'cs-challenges', label: 'Challenges' },
  { id: 'cs-learnings', label: 'Learnings' },
  { id: 'cs-next', label: 'Next' },
];

const pillClass =
  'inline-flex items-center gap-2 bg-bg-elevated text-text-secondary rounded-md px-4 py-1 text-sm font-instrumentsans font-medium border border-border-primary shadow-[inset_0px_0px_2px_2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0px_0px_4px_4px_rgba(255,255,255,0.04)]';

function LinkIcon({ type }: { type: CaseStudyLink['type'] }) {
  if (type === 'github') return <GitBranch size={16} />;
  if (type === 'live') return <Globe size={16} />;
  if (type === 'docs') return <BookOpen size={16} />;
  if (type === 'npm') return <Package size={16} />;
  return <Globe size={16} />;
}

export function CaseStudyView({ caseStudy }: { caseStudy: CaseStudy }) {
  const sections = CASE_STUDY_SECTIONS.filter((s) => {
    if (s.id === 'cs-links' && caseStudy.links.length === 0) return false;
    if (s.id === 'cs-metrics' && caseStudy.metrics.length === 0) return false;
    if (s.id === 'cs-gallery' && caseStudy.images.length === 0) return false;
    if (s.id === 'cs-learnings' && caseStudy.learnings.length === 0) return false;
    if (s.id === 'cs-next' && caseStudy.nextSteps.length === 0) return false;
    return true;
  });

  return (
    <div className="min-h-screen max-w-2xl mx-auto pb-8 font-instrumentsans">
      {/* Sticky breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="sticky top-14 z-30 w-full bg-bg-primary border-b border-border-primary px-4 lg:px-0 py-2.5"
      >
        <ol className="flex items-center gap-1 flex-wrap text-sm font-instrumentsans text-text-muted">
          <li>
            <Link to="/" className="hover:text-text-primary transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/projects" className="hover:text-text-primary transition-colors">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-text-secondary truncate max-w-[12rem] sm:max-w-none">
            {caseStudy.title}
          </li>
        </ol>
      </nav>

      <div className="px-4 lg:px-0 pt-8">
        {/* Header + banner */}
        <Reveal immediate y={10} className="w-full flex flex-col">
          <div className="w-full mb-6 flex flex-col items-start justify-start">
            <h1 className="text-4xl font-light tracking-tight text-text-primary font-instrumentserif leading-tight">
              {caseStudy.title}
            </h1>
            <span className="text-text-tertiary leading-relaxed pt-4 font-instrumentsans font-light tracking-tight text-[16px]">
              {caseStudy.tagline}
            </span>
          </div>

          <div className="w-full mb-10 border-b border-border-primary" />

          {caseStudy.bannerImage && (
            <div className="w-full overflow-hidden rounded-md bg-bg-elevated border border-border-primary/40 shadow-[inset_0px_0px_2px_2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0px_0px_4px_4px_rgba(255,255,255,0.04)]">
              <img
                src={caseStudy.bannerImage}
                alt={caseStudy.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </Reveal>

        {/* Technologies */}
        <Reveal className="w-full flex flex-col mt-10">
          <div id="cs-technologies" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Technologies Used</h2>
            <div className="w-full mt-4">
              <ul className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech) => (
                  <li key={tech} className={pillClass}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Overview */}
        <Reveal className="w-full flex flex-col mt-10">
          <div id="cs-overview" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Project Overview</h2>
            <div className="w-full mt-4">
              <CaseStudyText content={caseStudy.overview} size="base" />
            </div>
          </div>
        </Reveal>

        {/* Links */}
        {caseStudy.links.length > 0 && (
          <Reveal className="w-full flex flex-col mt-10">
            <div id="cs-links" className="w-full scroll-mt-28">
              <h2 className={sectionHeadingClass}>Project Links</h2>
              <div className="w-full mt-4 flex flex-wrap gap-4">
                {caseStudy.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${pillClass} hover:bg-hover-tint hover:border-border-accent active:scale-[0.97] transition-all duration-200`}
                  >
                    <LinkIcon type={link.type} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* Details / Features */}
        <Reveal className="w-full flex flex-col mt-10">
          <div id="cs-details" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Project Details</h2>
            <div className="w-full mt-4">
              <p className="text-text-primary font-instrumentsans font-medium mb-3 tracking-tight">
                What it does
              </p>
              <ul className="list-none space-y-2.5 pl-0">
                {caseStudy.features.map((feature, i) => (
                  <li key={i} className={bulletItemClass}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Metrics */}
        {caseStudy.metrics.length > 0 && (
          <Reveal className="w-full flex flex-col mt-10">
            <div id="cs-metrics" className="w-full scroll-mt-28">
              <h2 className={sectionHeadingClass}>At a Glance</h2>
              <div className="w-full mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {caseStudy.metrics.map((metric) => (
                  <div key={metric.label} className={`${pillClass} flex-col items-start py-3`}>
                    <span className="text-xs text-text-muted font-instrumentsans">
                      {metric.label}
                    </span>
                    <span className="font-medium mt-0.5 text-text-primary font-instrumentsans">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* Architecture — Mermaid */}
        <Reveal className="w-full flex flex-col mt-10">
          <div id="cs-architecture" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Project Architecture</h2>
          </div>
          {caseStudy.architecture.summary && (
            <div className="mt-4">
              <CaseStudyText content={caseStudy.architecture.summary} size="base" />
            </div>
          )}
          <div className="w-full mt-4">
            <MermaidDiagram chart={caseStudy.architecture.mermaid} />
          </div>
        </Reveal>

        {/* Gallery */}
        {caseStudy.images.length > 0 && (
          <div className="w-full flex flex-col gap-6 mt-10">
            {caseStudy.images.map((image, index) => (
              <figure
                key={image.src}
                id={index === 0 ? 'cs-gallery' : undefined}
                className={`w-full${index === 0 ? ' scroll-mt-28' : ''}`}
              >
                <div className="w-full overflow-hidden rounded-md bg-bg-elevated">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-auto w-full object-contain"
                  />
                </div>
                {image.caption && (
                  <figcaption className="mt-2 text-sm font-instrumentsans font-light text-text-muted tracking-tight">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {/* Problem */}
        <Reveal className="w-full flex flex-col mt-10">
          <div id="cs-problem" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Problem Statement</h2>
            <div className="w-full mt-4">
              <CaseStudyText content={caseStudy.problem} />
            </div>
          </div>
        </Reveal>

        {/* Challenges */}
        <Reveal className="w-full flex flex-col mt-10 gap-6">
          <div id="cs-challenges" className="w-full scroll-mt-28">
            <h2 className={sectionHeadingClass}>Challenges</h2>
          </div>
          {caseStudy.challenges.map((challenge) => (
            <div key={challenge.title}>
              <p className="text-[15px] sm:text-[16px] font-instrumentsans font-medium text-text-primary mb-2 tracking-tight">
                {challenge.title}
              </p>
              <CaseStudyText content={challenge.description} />
            </div>
          ))}
        </Reveal>

        {/* Learnings */}
        {caseStudy.learnings.length > 0 && (
          <Reveal className="w-full flex flex-col mt-10">
            <div id="cs-learnings" className="w-full scroll-mt-28">
              <h2 className={sectionHeadingClass}>Learnings</h2>
              <ul className="w-full mt-4 list-none space-y-2.5 pl-0">
                {caseStudy.learnings.map((learning, i) => (
                  <li key={i} className={bulletItemClass}>
                    {learning}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {/* Next steps */}
        <div className="w-full flex flex-col mt-10">
          {caseStudy.nextSteps.length > 0 && (
            <div id="cs-next" className="w-full scroll-mt-28">
              <h2 className={sectionHeadingClass}>Next Steps</h2>
              <ul className="w-full mt-4 list-none space-y-2.5 pl-0">
                {caseStudy.nextSteps.map((step, i) => (
                  <li key={i} className={bulletItemClass}>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-[16px] font-instrumentsans font-light text-text-tertiary my-8 text-center tracking-tight">
            Thanks for taking the time to read my project.
          </p>

          <div className="w-full mt-4 flex justify-between items-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-instrumentsans font-medium text-text-muted hover:text-text-primary transition-colors"
            >
              <ArrowLeft size={16} />
              Go back home
            </Link>
            {caseStudy.nextProject ? (
              <Link
                to={caseStudy.nextProject.href}
                className="inline-flex items-center gap-2 text-sm font-instrumentsans font-medium text-text-muted hover:text-text-primary transition-colors"
              >
                Next Project ({caseStudy.nextProject.title})
                <ArrowRight size={16} />
              </Link>
            ) : (
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-instrumentsans font-medium text-text-muted hover:text-text-primary transition-colors"
              >
                All Projects
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Closing */}
        <Reveal scale={0.985} className="w-full flex flex-col mt-8">
          <div className="group relative w-full overflow-hidden rounded-xl border border-border-primary card-inset-shadow h-32 sm:h-40 flex items-center justify-center bg-[#0b0d13]">
            {/* Background Image */}
            <img
              src="/kb.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none scale-[1.02] group-hover:scale-[1.05] transition-transform duration-700 ease-ios"
            />

            {/* Readability Scrim Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(10, 12, 18, 0.56) 0%, rgba(10, 12, 18, 0.42) 60%, rgba(10, 12, 18, 0.68) 100%)',
              }}
            />

            {/* Overlayed Text */}
            <h2 className="relative z-10 text-2xl sm:text-3xl font-light tracking-tight text-white font-instrumentserif drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              &ldquo;Keep Building&rdquo;
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Floating scroll progress pill */}
      <CaseStudyScrollNav sections={sections} />
    </div>
  );
}
