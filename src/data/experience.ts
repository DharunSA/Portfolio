// =============================================================
// EXPERIENCE DATA — sourced from résumé (+ retained Frontend internship)
// =============================================================

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate?: string;
  location?: string;
  type: "full-time" | "part-time" | "internship" | "freelance" | "contract";
  logo?: string;
  logoInitial: string; // First letter for placeholder logo
  logoColor: string;
  description: string;
  responsibilities: string[];
  techStack: string[];
  links?: { company?: string; };
}

export const experiences: Experience[] = [
  {
    id: "nermai-intern",
    company: "Nermai Technologies",
    role: "Android Application Developer Intern",
    period: "Sept 2026 – Oct 2026",
    startDate: "2026-09-01",
    endDate: "2026-10-31",
    type: "internship",
    logoInitial: "N",
    logoColor: "#0f172a",
    description:
      "Architected DialysisConnect with role-based dashboards across 5 user roles, a 3-step dialysis session workflow over 9 FastAPI/SQLAlchemy microservices, and runtime SQLite deduplication.",
    responsibilities: [
      "Architected DialysisConnect using React Native, Expo, TypeScript, and Zustand, with role-based dashboards for 5 user roles and multi-tenant data isolation.",
      "Built a 3-step dialysis session workflow (vitals, medications, dialyzer lifecycle) with JWT-secured REST APIs on a FastAPI/SQLAlchemy backend of 9 microservices, cutting clinical documentation overhead by 35%.",
      "Added runtime SQLite migrations and timestamp-based deduplication, removing HTTP 500 errors and improving reliability by 40%.",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Zustand", "FastAPI", "SQLAlchemy", "SQLite", "JWT", "REST APIs"],
    links: { company: "https://nermaitechnologies.com/" },
  },
  {
    id: "titan-intern",
    company: "Titan Company Limited",
    role: "Software Engineer Intern",
    period: "June 2025 – July 2025",
    startDate: "2025-06-01",
    endDate: "2025-07-31",
    location: "Bengaluru, Karnataka",
    type: "internship",
    logo: "/companies/titan.svg",
    logoInitial: "T",
    logoColor: "#1a1a2e",
    description:
      "Architected and deployed a scalable enterprise HR system for Titan's internal operations, increasing data processing efficiency and reducing administrative overhead significantly.",
    responsibilities: [
      "Architected a full-stack enterprise HR system on the MERN stack, improving internal data processing efficiency by 25%.",
      "Implemented JWT authentication and RESTful APIs securing access for 500+ directory users.",
      "Improved frontend performance by 30% via React dashboards with advanced state management and server-side filtering.",
      "Built attendance and project management modules with secure file handling, cutting manual admin work by 40%.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs", "JavaScript"],
    links: { company: "https://www.titancompany.in/" },
  },
  {
    id: "titan-frontend",
    company: "Titan Company Limited",
    role: "Frontend Developer",
    period: "June 2024",
    startDate: "2024-06-01",
    endDate: "2024-06-30",
    location: "Bengaluru, Karnataka",
    type: "internship",
    logo: "/companies/titan.svg",
    logoInitial: "T",
    logoColor: "#1a1a2e",
    description:
      "Developed a responsive vendor partnership landing page for the MBR Digital Transformation initiative, collaborating with the backend team for seamless integration.",
    responsibilities: [
      "Developed a responsive vendor partnership landing page using HTML, CSS, and ES6+ JavaScript, collaborating with the Python/Django backend team for integration.",
      "Implemented interactive UI components and ensured cross-browser compatibility, supporting the MBR Digital Transformation initiative.",
    ],
    techStack: ["HTML", "CSS", "JavaScript (ES6+)", "Python/Django"],
    links: { company: "https://www.titancompany.in/" },
  },
];

export function getExperiencesSorted(): Experience[] {
  return [...experiences].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
}
