import { projects, type Project } from "./projects";

export interface CaseStudyLink {
  label: string;
  href: string;
  type: "github" | "live" | "docs" | "npm" | "other";
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  role: string;
  timeline: string;
  status: "completed" | "in-progress" | "maintained";
  overview: string;
  technologies: string[];
  links: CaseStudyLink[];
  metrics: CaseStudyMetric[];
  features: string[];
  problem: string;
  challenges: { title: string; description: string }[];
  architecture: {
    summary: string;
    mermaid: string;
  };
  images: CaseStudyImage[];
  learnings: string[];
  nextSteps: string[];
  bannerImage?: string;
  youtubeId?: string;
  videoUrl?: string;
  loomId?: string;
  nextProject?: {
    title: string;
    href: string;
  };
}

const FALLBACK_ARCHITECTURE = {
  summary: "High-level component and data flow architecture.",
  mermaid: "flowchart LR\n  Client[Client] --> App[Application]\n  App --> Data[Data layer]",
};

const FALLBACK_CHALLENGES = [
  {
    title: "Implementation details",
    description: "Core engineering challenges and trade-offs explored during development.",
  },
];

function getLinkType(link: keyof Project["links"]): CaseStudyLink["type"] {
  if (link === "github" || link === "live" || link === "npm" || link === "docs") {
    return link;
  }
  return "other";
}

export function getProjectCaseStudy(project: Project): CaseStudy {
  const sections = project.caseStudySections ?? {};
  const links = Object.entries(project.links)
    .filter((entry): entry is [keyof Project["links"], string] => {
      return Boolean(entry[1]) && !String(entry[1]).startsWith("[");
    })
    .map(([type, href]) => ({
      label: type === "github" ? "GitHub" : type === "live" ? "Live Site" : type,
      href,
      type: getLinkType(type),
    }));

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const next = currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : undefined;

  return {
    id: project.id,
    slug: project.id,
    title: project.title,
    tagline: project.description,
    role: "Developer",
    timeline: project.completedDate ?? "Present",
    status: project.status ?? "in-progress",
    overview: sections.overview ?? project.description,
    technologies: project.tags,
    links,
    metrics:
      sections.metrics ??
      (project.tags.length > 0
        ? [{ label: "Technologies", value: String(project.tags.length) }]
        : []),
    features: project.features,
    problem: sections.problem ?? project.caseStudy ?? project.description,
    challenges:
      sections.challenges && sections.challenges.length > 0
        ? sections.challenges
        : FALLBACK_CHALLENGES,
    architecture: {
      summary: sections.architecture?.summary ?? FALLBACK_ARCHITECTURE.summary,
      mermaid: sections.architecture?.mermaid ?? FALLBACK_ARCHITECTURE.mermaid,
    },
    images: sections.images ?? [],
    learnings: sections.learnings ?? [],
    nextSteps: sections.nextSteps ?? [],
    bannerImage: project.bannerImage ?? project.mockupImage,
    youtubeId: project.youtubeId,
    videoUrl: project.videoUrl,
    loomId: project.loomId,
    nextProject: next && next.id !== project.id
      ? { title: next.title, href: `/projects/${next.id}` }
      : undefined,
  };
}
