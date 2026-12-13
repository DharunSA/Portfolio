// =============================================================
// SKILLS / TECH STACK — sourced from Dharun_Saravanakumar_Resume.pdf
// =============================================================

export interface TechItem {
  name: string;
  category: "languages" | "frameworks" | "cloud" | "tools";
  icon: string;
}

const devicon = (name: string, style = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${style}.svg`;

export const techRegistry: TechItem[] = [
  // Languages
  { name: "C/C++", category: "languages", icon: devicon("cplusplus") },
  { name: "Python", category: "languages", icon: devicon("python") },
  { name: "JavaScript", category: "languages", icon: devicon("javascript") },
  { name: "TypeScript", category: "languages", icon: devicon("typescript") },
  { name: "SQL", category: "languages", icon: devicon("azuresqldatabase") },
  { name: "MATLAB", category: "languages", icon: devicon("matlab") },
  { name: "Verilog", category: "languages", icon: "https://img.shields.io/badge/Verilog-B22222?style=flat&logo=v&logoColor=white" },

  // Frontend, Mobile & Frameworks
  { name: "React.js", category: "frameworks", icon: devicon("react") },
  { name: "Next.js", category: "frameworks", icon: devicon("nextjs") },
  { name: "React Native", category: "frameworks", icon: "/icons/reactnative.png" },
  { name: "Expo", category: "frameworks", icon: "/icons/expo.webp" },
  { name: "Vite", category: "frameworks", icon: "/icons/vite.svg" },
  { name: "HTML5", category: "frameworks", icon: "/icons/html.png" },
  { name: "CSS3", category: "frameworks", icon: "/icons/css.png" },
  { name: "Node.js", category: "frameworks", icon: devicon("nodejs") },
  { name: "Express.js", category: "frameworks", icon: devicon("express") },
  { name: "FastAPI", category: "frameworks", icon: devicon("fastapi") },
  { name: "Flask", category: "frameworks", icon: devicon("flask") },
  { name: "SQLAlchemy", category: "frameworks", icon: devicon("sqlalchemy") },
  { name: "TensorFlow", category: "frameworks", icon: devicon("tensorflow") },
  { name: "PyTorch", category: "frameworks", icon: devicon("pytorch") },
  { name: "Keras", category: "frameworks", icon: devicon("keras") },
  { name: "Scikit-learn", category: "frameworks", icon: devicon("scikitlearn") },
  { name: "Pandas", category: "frameworks", icon: devicon("pandas") },
  { name: "OpenCV", category: "frameworks", icon: devicon("opencv") },
  { name: "Tailwind CSS", category: "frameworks", icon: devicon("tailwindcss") },

  // Databases & Cloud
  { name: "MongoDB", category: "cloud", icon: devicon("mongodb") },
  { name: "PostgreSQL", category: "cloud", icon: "/icons/postgresql.png" },
  { name: "SQLite", category: "cloud", icon: "/icons/sqlite.jpeg" },
  { name: "Firebase", category: "cloud", icon: devicon("firebase") },
  { name: "Supabase", category: "cloud", icon: "/icons/supabase.jpeg" },
  { name: "GCP", category: "cloud", icon: devicon("googlecloud") },
  { name: "AWS", category: "cloud", icon: devicon("amazonwebservices", "plain-wordmark") },
  { name: "REST APIs", category: "cloud", icon: devicon("fastapi") },

  // DevOps, Testing & Hardware
  { name: "Git", category: "tools", icon: devicon("git") },
  { name: "Docker", category: "tools", icon: devicon("docker") },
  { name: "Nginx", category: "tools", icon: devicon("nginx") },
  { name: "Kubernetes", category: "tools", icon: devicon("kubernetes") },
  { name: "GitHub Actions", category: "tools", icon: devicon("githubactions") },
  { name: "Linux", category: "tools", icon: devicon("linux") },
  { name: "Postman", category: "tools", icon: devicon("postman") },
  { name: "Jest", category: "tools", icon: "/icons/jest.jpeg" },
  { name: "Vitest", category: "tools", icon: devicon("vitest") },
  { name: "PyTest", category: "tools", icon: devicon("pytest") },
  { name: "VS Code", category: "tools", icon: devicon("vscode") },
  { name: "Arduino", category: "tools", icon: devicon("arduino") },
  { name: "Raspberry Pi", category: "tools", icon: devicon("raspberrypi") },
];
