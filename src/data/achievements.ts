// =============================================================
// ACHIEVEMENTS & LEADERSHIP DATA — sourced from LaTeX résumé
// =============================================================

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: "trophy" | "star" | "users" | "award";
}

export const achievements: Achievement[] = [
  {
    id: "gdg-web-lead",
    title: "Web Development Lead",
    subtitle: "GDG (Google Developer Group) — IIIT Sri City",
    date: "2025 — Present",
    description:
      "Mentoring 750+ students in modern web stacks and AI-driven app deployment through workshops and bootcamps.",
    icon: "users",
  },
  {
    id: "electroforge-winner",
    title: "Electroforge Hackathon — 1st Place",
    subtitle: "50+ competing teams",
    date: "November 2024",
    description:
      "Secured 1st place among 50+ teams for a real-time IoT water-quality monitoring system with a React analytics dashboard.",
    icon: "trophy",
  },
  {
    id: "abhisarga-sponsorship",
    title: "Core Sponsorship Team",
    subtitle: "Abhisarga '25 — Annual Cultural Fest",
    date: "2025",
    description:
      "Negotiated corporate partnerships, driving a 20% increase in the event's operational budget.",
    icon: "star",
  },
];

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  startDate: string;
  location: string;
  gpa: string;
  logo?: string;
  coursework: string[];
}

export const education: EducationEntry[] = [
  {
    id: "iiit-sricty",
    institution: "Indian Institute of Information Technology, Sri City",
    degree: "B.Tech in Electronics and Communication Engineering",
    period: "August 2023 – Present",
    startDate: "2023-08-01",
    location: "Chittoor, AP",
    gpa: "8.4 / 10.0",
    logo: "/education/iiit-sricity.png",
    coursework: [
      "Data Structures & Algorithms",
      "System Design",
      "Operating Systems",
      "Database Management",
      "Machine Learning",
      "Embedded Systems",
      "IoT",
      "OOP",
      "Computer Networks",
    ],
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerLogo: string;
  credential: string;
  date?: string;
  description?: string;
}

export const certificates: Certificate[] = [
  {
    id: "gcp-cert",
    title: "Google Cloud Skills Boost",
    issuer: "Google Cloud Platform",
    issuerLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
    credential: "[YOUR_GCP_LINKEDIN_CERTIFICATE_LINK]",
    date: "2023",
    description:
      "Completed multiple GCP Skill Badges covering Cloud Computing, ML APIs, VPC, Cloud Networking, IAM, Compute Engine, Cloud Storage, and Infrastructure Management.",
  },
];
