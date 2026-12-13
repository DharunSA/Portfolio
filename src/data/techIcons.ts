export const techIconMap: Record<string, string> = {
  // Frontend
  "React 19": "/icons/react.png",
  "React.js": "/icons/react.png",
  "React": "/icons/react.png",
  "React Flow": "/icons/react.png",
  "React Router": "/icons/reactrouter.svg",
  "Next.js 16": "/icons/nextjs.jpeg",
  "Next.js 14": "/icons/nextjs.jpeg",
  "Next.js": "/icons/nextjs.jpeg",
  "TypeScript": "/icons/typescript.png",
  "JavaScript": "/icons/js.png",
  "Tailwind CSS": "/icons/tailwindcss.jpeg",
  "Vite": "/icons/vite.svg",
  "Vitest": "/icons/vite.svg",
  "TanStack Query": "/icons/react.png",
  "Zustand": "/icons/react.png",
  "Leaflet.js": "/icons/js.png",
  "Chart.js": "/icons/js.png",
  "GSAP": "/icons/gsap.svg",
  "Framer Motion": "/icons/framer.jpeg",

  // Backend & Databases
  "Node.js": "/icons/nodejs.png",
  "FastAPI": "/icons/fastapi.webp",
  "Python": "/icons/python.png",
  "PostgreSQL": "/icons/postgresql.png",
  "MongoDB": "/icons/mongodb.png",
  "Firebase": "/icons/database.png",
  "Supabase": "/icons/supabase.jpeg",
  "SQLAlchemy": "/icons/database.png",
  "SQLite": "/icons/sqlite.jpeg",
  "Express": "/icons/js.png",
  "Express.js": "/icons/js.png",
  "REST APIs": "/icons/nodejs.png",
  "JWT": "/icons/js.png",
  "Cloudinary": "/icons/database.png",

  // DevOps & Languages
  "Docker": "/icons/docker.jpeg",
  "Docker Compose": "/icons/docker.jpeg",
  "C++": "/icons/python.png",
  "Unity": "/icons/github.png",

  // AI & Hardware / IoT
  "AI": "/icons/cursor.webp",
  "Gemini AI": "/icons/cursor.webp",
  "RAG": "/icons/cursor.webp",
  "Edge AI": "/icons/python.png",
  "YOLO": "/icons/python.png",
  "Machine Learning": "/icons/xgboost.png",
  "Deep RL (DDQN)": "/icons/xgboost.png",
  "Graph Neural Networks": "/icons/xgboost.png",
  "PyTorch": "/icons/python.png",
  "TensorFlow": "/icons/xgboost.png",
  "NumPy": "/icons/python.png",
  "Raspberry Pi 5": "/icons/docker.jpeg",
  "ESP32": "/icons/database.png",
  "IoT": "/icons/docker.jpeg",
  "Full-Stack": "/icons/github.png",
};

const normalizedMap = new Map<string, string>();
for (const [key, value] of Object.entries(techIconMap)) {
  normalizedMap.set(key.toLowerCase().replace(/[\s.\-_]/g, ""), value);
}

export function getTechIcon(tag: string): string | undefined {
  if (techIconMap[tag]) return techIconMap[tag];
  const normalized = tag.toLowerCase().replace(/[\s.\-_]/g, "");
  return normalizedMap.get(normalized);
}

export function hasTechIcon(tag: string): boolean {
  return Boolean(getTechIcon(tag));
}
