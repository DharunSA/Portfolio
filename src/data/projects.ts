// =============================================================
// PROJECTS DATA
// featured: true  → shown on home page (exactly 4 cards, 2×2 grid)
// featured: false → shown on /projects page & case studies
// =============================================================

export interface ProjectCaseStudyChallenge {
  title: string;
  description: string;
}

export interface ProjectCaseStudyMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCaseStudySections {
  overview?: string;
  problem?: string;
  architecture?: {
    summary?: string;
    mermaid?: string;
  };
  challenges?: ProjectCaseStudyChallenge[];
  learnings?: string[];
  nextSteps?: string[];
  metrics?: ProjectCaseStudyMetric[];
  images?: ProjectCaseStudyImage[];
}

export interface Project {
  id: string;
  numberId: string;
  title: string;
  completedDate: string | null;
  description: string;
  caseStudy?: string;
  caseStudySections?: ProjectCaseStudySections;
  features: string[];
  tags: string[];
  bannerImage?: string;
  mockupImage?: string;
  youtubeId?: string;
  videoUrl?: string;
  loomId?: string;
  status: "completed" | "in-progress" | "maintained";
  featured: boolean;
  links: {
    github?: string;
    live?: string;
    npm?: string;
    docs?: string;
  };
}

export const projects: Project[] = [
  // ── HOME PAGE (featured = true, exactly 4) ─────────────────
  {
    id: "formix",
    numberId: "01",
    title: "Formix",
    completedDate: "2026-09",
    description:
      "Conversational Form Intelligence & SaaS Platform with drag-and-drop form building, Ask Formix AI schema generation, and an event-driven Automations Engine.",
    features: [
      "Drag-and-drop form builder (@dnd-kit) with keyboard-driven animated respondent flows",
      "Ask Formix AI (Gemini / Groq / OpenAI) for schema generation & natural language response insights",
      "Atomic debounced autosave engine with temporary ID reconciliation via TanStack Query v5",
      "Event-driven Automations Engine: live webhooks, conditional action routing, aggregate CSV analytics",
      "Auto-syncing CRM Contacts Hub with SQLAlchemy 2.0 / Pydantic v2 FastAPI backend",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL", "TanStack Query", "Framer Motion", "AI"],
    status: "completed",
    featured: true,
    mockupImage: "/projects/formix.png",
    bannerImage: "/projects/formix.png",
    links: {
      github: "https://github.com/DharunSA/Formix",
      live: "https://formix-delta.vercel.app",
    },
    caseStudySections: {
      overview:
        "Formix is a full-stack conversational form intelligence and SaaS platform built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, FastAPI, and SQLAlchemy 2.0. It pairs a `@dnd-kit` drag-and-drop studio and Framer Motion animated respondent flow with **Ask Formix AI** (supporting Gemini, Groq, and OpenAI) to generate form schemas automatically, surface response insights, and trigger downstream workflows through an event-driven Automations Engine and Contacts Hub.",
      metrics: [
        { label: "AI Providers", value: "Gemini / Groq / OpenAI" },
        { label: "Frontend", value: "Next.js 16 + React 19" },
        { label: "Backend", value: "FastAPI + SQLAlchemy 2.0" },
        { label: "State Sync", value: "TanStack Query v5" },
      ],
      problem:
        "Traditional form builders treat creation, submission, sentiment review, and CRM follow-ups as disconnected steps. Teams spend hours manually authoring schemas, reconciling unsaved builder edits, and wiring brittle third-party glue just to route responses into webhooks or contact records.",
      architecture: {
        summary:
          "The Next.js 16 / React 19 client synchronizes builder state via an atomic debounced autosave engine backed by TanStack Query v5. FastAPI handles schema persistence in PostgreSQL/SQLite through SQLAlchemy 2.0 and Pydantic v2, dispatches LLM calls for schema synthesis and insights, and runs the Automations Engine for webhooks, CSV exports, and CRM syncing.",
        mermaid: `flowchart LR
  Builder["Next.js 16 + React 19 Studio"] -->|"Debounced Autosave"| API["FastAPI + Pydantic v2"]
  Respondent["Keyboard Respondent Flow"] -->|"Submit"| API
  API <-->|"SQLAlchemy 2.0"| DB[("PostgreSQL / SQLite")]
  API <-->|"Schema & Sentiment"| AI["Ask Formix AI (Gemini / Groq / OpenAI)"]
  API --> Engine["Automations Engine"]
  Engine --> Webhooks["Live Webhooks"]
  Engine --> CRM["CRM Contacts Hub"]
  Engine --> CSV["Aggregate CSV Analytics"]`,
      },
      challenges: [
        {
          title: "Atomic debounced autosave & ID reconciliation",
          description:
            "Rapid edits on newly created form fields generate temporary client IDs before the server returns canonical database IDs. Designing an atomic debounced autosave pipeline with TanStack Query v5 reconciliation prevented duplicate writes and out-of-order overwrites.",
        },
        {
          title: "Multi-provider AI schema generation",
          description:
            "Supporting Gemini, Groq, and OpenAI behind a unified schema-generation and response-analysis interface required strict Pydantic validation so AI outputs always match the drag-and-drop form schema.",
        },
      ],
      learnings: [
        "Temporary-to-canonical ID reconciliation in optimistic client editors prevents subtle race conditions during fast typing.",
        "Event-driven automation routing works best when webhook delivery, conditional branching, and CRM contact syncing share one normalized submission payload.",
      ],
      nextSteps: [
        "Expand conditional logic branching inside the Automations Engine.",
        "Add team workspaces and role-based permissions for enterprise form studios.",
      ],
    },
  },
  {
    id: "trinetra-rover",
    numberId: "02",
    title: "Trinetra Rover",
    completedDate: "2025-12",
    description:
      "Semi-autonomous AI surveillance rover securing external research funding. Combines edge AI on Raspberry Pi 5 with ESP32 sensor fusion and a YOLO visual pipeline achieving 92% classification accuracy.",
    features: [
      "Acoustic Classification model + YOLO Visual AI pipeline — 92% classification accuracy",
      "Semi-autonomous navigation with ESP32 sensor fusion",
      "Real-time React.js + Firebase dashboard with sub-200ms UDP latency",
      "Secured external research funding from IIIT Sri City",
      "Edge AI inference on Raspberry Pi 5",
    ],
    tags: ["Raspberry Pi 5", "ESP32", "YOLO", "React.js", "Firebase", "Python", "Edge AI", "IoT"],
    status: "completed",
    featured: true,
    mockupImage: "/projects/trinetra.png",
    bannerImage: "/projects/trinetra.png",
    links: {},
    caseStudySections: {
      overview:
        "Trinetra Rover is a multi-modal semi-autonomous AI surveillance platform that secured external research funding at IIIT Sri City. It combines a **Raspberry Pi 5** for on-device edge AI inference (Acoustic Classification + YOLO Visual AI) with an **ESP32** microcontroller for low-level sensor fusion and motor control, paired with a real-time **React.js + Firebase** operator dashboard running over sub-200ms UDP command protocols.",
      metrics: [
        { label: "Threat Accuracy", value: "92%" },
        { label: "Command Latency", value: "< 200ms (UDP)" },
        { label: "Edge Compute", value: "Raspberry Pi 5" },
        { label: "Recognition", value: "Funded Research" },
      ],
      problem:
        "Remote perimeter surveillance in bandwidth-constrained environments cannot rely purely on cloud video streaming or single-modality sensors. High network latency breaks teleoperation, while visual-only detection misses occluded or off-axis acoustic threats.",
      architecture: {
        summary:
          "Raspberry Pi 5 runs the Acoustic Classification model and YOLO Visual AI pipeline locally on the rover. An ESP32 handles real-time motor actuation and multi-sensor fusion, while low-latency UDP sockets bridge operator commands and telemetry with the React.js + Firebase dashboard.",
        mermaid: `flowchart LR
  Sensors["Camera + Mic + Environmental Sensors"] --> Pi["Raspberry Pi 5 Edge AI"]
  Pi -->|"YOLO + Acoustic AI (92%)"| Fusion["ESP32 Sensor Fusion & Control"]
  Fusion --> Motors["Rover Drive & Actuators"]
  Pi <-->|"UDP (< 200ms)"| Dash["React.js Operator Dashboard"]
  Pi --> Firebase[("Firebase Telemetry & Alerts")]
  Firebase --> Dash`,
      },
      challenges: [
        {
          title: "Running multi-modal AI within edge compute limits",
          description:
            "Executing both acoustic classification and YOLO visual inference simultaneously on a Raspberry Pi 5 required optimizing frame cadence and model pipelines so threat detection remained responsive without thermal throttling.",
        },
        {
          title: "Sub-200ms command responsiveness",
          description:
            "Standard HTTP polling introduced unacceptable steering lag for semi-autonomous teleoperation. Switching control channels to lightweight UDP command protocols brought end-to-end command latency below 200ms.",
        },
      ],
      learnings: [
        "Combining acoustic classification with visual YOLO inference improves threat confidence when cameras have blind spots or poor lighting.",
        "Separating high-level AI inference (Raspberry Pi 5) from real-time actuator and sensor loops (ESP32) yields far more predictable hardware control.",
      ],
      nextSteps: [
        "Package the telemetry stack into a containerized deployment for multi-rover fleet coordination.",
        "Add autonomous return-to-base path recovery on signal loss.",
      ],
    },
  },
  {
    id: "freshaudit",
    numberId: "03",
    title: "FreshAudit",
    completedDate: "2026-03",
    description:
      "B2B produce supply chain & cold-chain SaaS with an Arrhenius kinetic decay physics engine over IoT sensor telemetry for shelf-life prediction and Leaflet.js live GPS transit mapping.",
    features: [
      "Arrhenius kinetic decay physics engine on live IoT telemetry for real-time shelf-life prediction",
      "Integrated Leaflet.js for live GPS tracking and dynamic pricing driven by shelf-life and logistics metrics",
      "JWT authentication, role-based access control, Helmet security, and an immutable chain-of-custody ledger",
      "Firebase Realtime DB + Chart.js analytics with Node.js/Express backend",
      "Hackathon winner — Electroforge 2024 (1st place, 50+ teams)",
    ],
    tags: ["React 19", "Vite", "Node.js", "Express", "Firebase", "Leaflet.js", "Chart.js", "IoT", "JWT"],
    status: "completed",
    featured: true,
    mockupImage: "/projects/freshaudit.png",
    bannerImage: "/projects/freshaudit.png",
    links: {
      github: "https://github.com/DharunSA/FreshAudit-Platform",
    },
    caseStudySections: {
      overview:
        "FreshAudit is a full-stack B2B produce supply chain and cold-chain SaaS platform built with **React 19, Vite, Tailwind CSS, Chart.js, Node.js, Express, and Firebase Realtime DB**. It models real-time spoilage using an **Arrhenius kinetic decay physics engine** driven by live IoT telemetry, integrates **Leaflet.js** for live GPS transit mapping, and adjusts lot valuation through a dynamic pricing engine with JWT RBAC and an immutable chain-of-custody ledger.",
      metrics: [
        { label: "Physics Model", value: "Arrhenius Decay" },
        { label: "Transit Map", value: "Leaflet.js Live GPS" },
        { label: "Access Control", value: "JWT + RBAC" },
        { label: "Hackathon", value: "1st / 50+ Teams" },
      ],
      problem:
        "Cold-chain produce shipments lose significant value when brief temperature excursions go unnoticed until arrival. Static expiry dates ignore cumulative thermal exposure in transit, leaving suppliers and buyers without transparent pricing or verifiable chain-of-custody records.",
      architecture: {
        summary:
          "IoT transit sensors stream temperature and GPS coordinates into Firebase Realtime DB. The Node.js/Express backend enforces JWT RBAC, Helmet security, and chain-of-custody verification while evaluating Arrhenius decay curves to drive dynamic pricing, Chart.js telemetry analytics, and live Leaflet.js map visualizations in the React 19 + Vite frontend.",
        mermaid: `flowchart LR
  IoT["Cold-Chain IoT Sensors + GPS"] --> RTDB[("Firebase Realtime DB")]
  RTDB --> Express["Node.js / Express API"]
  Express -->|"JWT + RBAC"| Custody["Chain-of-Custody Ledger"]
  Express --> Physics["Arrhenius Kinetic Decay Engine"]
  Physics --> Pricing["Dynamic Pricing Engine"]
  RTDB --> UI["React 19 + Vite + Chart.js"]
  Pricing --> UI
  UI --> Map["Leaflet.js Live Transit Map"]`,
      },
      challenges: [
        {
          title: "Translating continuous thermal telemetry into shelf-life",
          description:
            "Integrating cumulative temperature fluctuations using the Arrhenius equation required normalizing asynchronous sensor intervals into accurate remaining-shelf-life predictions and transparent dynamic pricing adjustments.",
        },
        {
          title: "Role-based chain-of-custody handoffs",
          description:
            "Producers, logistics carriers, and wholesale auditors each required scoped permissions and tamper-evident handoff transitions enforced cleanly through JWT middleware.",
        },
      ],
      learnings: [
        "Pairing physical decay models with live telemetry delivers actionable, explainable supply-chain metrics compared to black-box thresholds.",
        "Real-time map visualization paired with batch-level health scores helps operators intervene before a shipment spoils.",
      ],
      nextSteps: [
        "Add automated threshold alerts via webhook/SMS when cold-chain excursions exceed safe bounds.",
        "Support offline edge buffering for cellular dead zones along rural freight corridors.",
      ],
    },
  },
  {
    id: "titan-hr-helpdesk",
    numberId: "04",
    title: "Titan HR Helpdesk",
    completedDate: "2025-07",
    description:
      "Dockerized MERN Digital IT/HR Helpdesk & Service System built for Titan Company Limited with JWT role access, attendance/leave workflows, Recharts analytics, and Cloudinary photo management.",
    features: [
      "35% reduction in ticket resolution turnaround time and 40% reduction in manual admin overhead",
      "JWT-based authentication & RBAC (Admin/Employee) for 500+ active directory users",
      "Real-time clock-in/clock-out attendance tracking, leave management, and Recharts analytics dashboards",
      "Profile photo cropping (`react-easy-crop`) backed by Cloudinary media storage",
      "Containerized Nginx + Express + MongoDB deployment via Docker Compose",
    ],
    tags: ["React 19", "Node.js", "Express", "MongoDB", "JWT", "Docker Compose", "Tailwind CSS", "GSAP", "React Router"],
    status: "completed",
    featured: true,
    mockupImage: "/projects/titan-helpdesk.png",
    bannerImage: "/projects/titan-helpdesk.png",
    links: {
      github: "https://github.com/DharunSA/Titan-HR-Helpdesk",
    },
    caseStudySections: {
      overview:
        "Built during my Software Engineer Internship at **Titan Company Limited**, Titan HR Helpdesk is a full-stack Digital IT/HR Helpdesk & Service System powered by **React 19 (Vite), Tailwind CSS v4, GSAP, Recharts, Node.js, Express 5, MongoDB/Mongoose, and Cloudinary**, packaged with **Docker Compose & Nginx**. Serving **500+ active directory users**, it unifies IT support ticketing, attendance clock-in/clock-out, leave management, and profile photo cropping with role-based JWT security.",
      metrics: [
        { label: "Ticket Turnaround", value: "35% Faster" },
        { label: "Frontend Perf", value: "+30% Optimized" },
        { label: "Admin Overhead", value: "-40% Reduced" },
        { label: "Directory Scale", value: "500+ Users" },
      ],
      problem:
        "Enterprise IT support requests, HR attendance workflows, leave approvals, and employee records were handled across fragmented manual channels, increasing administrative overhead and slowing down resolution visibility.",
      architecture: {
        summary:
          "Nginx serves the React 19 Vite SPA and proxies `/api/` traffic to the Express 5 / Node.js backend inside a Docker Compose `mern-network`. MongoDB persists tickets, attendance logs, leaves, and user directories while Cloudinary stores cropped employee profile avatars.",
        mermaid: `flowchart LR
  Users["500+ Active Directory Users"] --> Nginx["Nginx Reverse Proxy + React 19 SPA"]
  Nginx -->|"/api/ (JWT + Rate Limit)"| Express["Node.js / Express 5 API"]
  Express --> Tickets["Helpdesk & Leave Workflows"]
  Express --> Attendance["Attendance Clock-In / Out"]
  Express --> Media["Cloudinary Avatar Storage"]
  Tickets --> Mongo[("MongoDB + Mongoose")]
  Attendance --> Mongo`,
      },
      challenges: [
        {
          title: "Keeping enterprise dashboards fast at scale",
          description:
            "Loading large ticket and attendance tables on the client slowed down administrative workflows. Moving filtering, sorting, and pagination server-side and refining React state management improved frontend performance by 30%.",
        },
        {
          title: "Containerized multi-service setup & security",
          description:
            "Packaging frontend, Express API, and standalone MongoDB via Docker Compose with rate-limiting, `express-validator`, Nodemailer password resets, and Cloudinary image cleanup ensured reliable deployments.",
        },
      ],
      learnings: [
        "Server-side filtering and clean REST pagination are essential for enterprise operational tables.",
        "Reverse-proxying SPA routes and API requests through Nginx inside Docker Compose keeps production routing predictable.",
      ],
      nextSteps: [
        "Add automated SLA escalation notifications for overdue support tickets.",
        "Provide scheduled PDF/CSV compliance summaries for department leads.",
      ],
    },
  },

  // ── ADDITIONAL GITHUB PROJECTS (/projects page) ───────────
  {
    id: "vaerline",
    numberId: "05",
    title: "VaerLine",
    completedDate: "2026-08",
    description:
      "Interactive, AI-powered living family tree visualization platform with React Flow & Dagre topological layout, dual-LLM natural language parsing (Gemini Flash + Groq), and drag-and-drop relationship linking.",
    features: [
      "Interactive graph canvas powered by React Flow (@xyflow/react) & Dagre with strict generation alignment",
      "Dual Live AI Engine: Google Gemini Flash primary parser + Groq Llama 3.1 fast fallback + offline regex parser",
      "Hybrid drag-and-drop handle-to-handle relationship linker and side-to-side marriage edges",
      "Fuzzy search (Fuse.js) with BFS degree-of-kinship pathfinding and AI family story generator",
      "Supabase persistence, Zustand state management, and Vitest automated test suite",
    ],
    tags: ["React", "TypeScript", "Vite", "React Flow", "Zustand", "Supabase", "Tailwind CSS", "Vitest", "Gemini AI"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/vaerline.png",
    bannerImage: "/projects/vaerline.png",
    links: {
      github: "https://github.com/DharunSA/VaerLine",
    },
    caseStudySections: {
      overview:
        "**VaerLine** (*Your roots, in one line*) is an interactive, AI-enhanced family tree visualization platform built with **React 18, TypeScript, Vite, Tailwind CSS v4, React Flow, Dagre, Zustand, and Supabase**. Users can describe family relationships in natural language or wire nodes directly via drag-and-drop handles, with BFS kinship degree calculation and AI-generated family biographies.",
      metrics: [
        { label: "Graph Engine", value: "React Flow + Dagre" },
        { label: "AI Stack", value: "Gemini + Groq + Regex" },
        { label: "Search & Path", value: "Fuse.js + BFS Kinship" },
        { label: "Testing", value: "Vitest + Testing Lib" },
      ],
      problem:
        "Conventional genealogy tools rely on rigid forms that break down when users enter messy multi-generational stories or want to visually connect non-linear family links without overlapping lines.",
      architecture: {
        summary:
          "Zustand manages graph nodes and edges while Dagre computes generation-aligned coordinates for React Flow. Natural-language prompts route to Gemini Flash (with Groq Llama 3.1 fallback and an offline regex parser), Fuse.js powers instant fuzzy lookup, and Supabase handles cloud persistence.",
        mermaid: `flowchart LR
  Input["NL Prompt or Drag-and-Drop Canvas"] --> Parser["Gemini Flash / Groq / Offline Regex"]
  Parser --> Store["Zustand Graph Store"]
  Store --> Layout["Dagre Generation Layout"]
  Layout --> Canvas["React Flow Interactive Canvas"]
  Store --> BFS["Fuse.js + BFS Kinship Calculator"]
  Store <--> Supa[("Supabase Persistence")]`,
      },
      challenges: [
        {
          title: "Preventing edge collisions across generations",
          description:
            "Enforcing generation row alignment with birth-year fallbacks and rendering side-to-side mid-card marriage edges with floating heart badges prevented line overlap with vertical parent-child arrows.",
        },
        {
          title: "Zero-downtime natural language parsing",
          description:
            "Combining Google Gemini Flash for complex sentences, Groq Llama 3.1 for sub-second fallback, and a local regex parser guaranteed reliable graph extraction even offline.",
        },
      ],
      learnings: [
        "Separating graph topology layout (Dagre) from interactive rendering (React Flow) keeps large multi-generational trees smooth and readable.",
      ],
      nextSteps: [
        "Add Gedcom import/export compatibility for archival genealogy datasets.",
      ],
    },
  },
  {
    id: "plumai-claims-adjudicator",
    numberId: "06",
    title: "Plum OPD Claim Adjudicator",
    completedDate: "2026-07",
    description:
      "Serverless Next.js 14 application leveraging RAG and Google Gemini Vision AI multimodal OCR & reasoning to automate medical data extraction and OPD insurance claim adjudication.",
    features: [
      "Multimodal OCR & reasoning over medical bills/prescriptions via @google/genai (Gemini Vision AI)",
      "RAG-backed policy rule matching outputting structured decisions (approve / reject / partial / manual-review)",
      "Schema-validated adjudication pipelines using TypeScript and Zod",
      "Automated evaluation harness (`npm run eval`) and synthetic PDF claim document generator (`pdfkit`)",
    ],
    tags: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini AI", "RAG"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/plumai.png",
    bannerImage: "/projects/plumai.png",
    links: {
      github: "https://github.com/DharunSA/plumai-claims-adjudicator",
    },
    caseStudySections: {
      overview:
        "Built as a serverless **Next.js 14 (App Router)** application in TypeScript, the **Plum OPD Claim Adjudicator** automates Outpatient Department (OPD) insurance claim processing using **Google Gemini Vision AI (`@google/genai`)**, Retrieval-Augmented Generation (RAG), and **Zod** structured validation to classify claims into `approve`, `reject`, `partial`, or `manual-review` outcomes.",
      metrics: [
        { label: "Framework", value: "Next.js 14 + TS" },
        { label: "AI Engine", value: "Gemini Vision + RAG" },
        { label: "Validation", value: "Strict Zod Schemas" },
        { label: "QA Harness", value: "Automated Evals" },
      ],
      problem:
        "Manual review of scanned OPD medical receipts, doctor prescriptions, and policy exclusions is slow, inconsistent, and error-prone across diverse document formats.",
      architecture: {
        summary:
          "Uploaded OPD documents pass through Gemini Vision multimodal OCR to extract line items and diagnoses, are cross-checked against policy rules via RAG, validated against Zod schemas, and benchmarked with an automated evaluation script (`scripts/run-evals.ts`).",
        mermaid: `flowchart LR
  Docs["OPD Bills & Prescriptions"] --> Vision["Gemini Vision Multimodal OCR"]
  Vision --> RAG["Policy Rule RAG Context"]
  RAG --> Reason["Adjudication Reasoning Engine"]
  Reason --> Zod["Zod Structured Output"]
  Zod --> Decision["Approve / Reject / Partial / Review"]`,
      },
      challenges: [
        {
          title: "Deterministic outputs from multimodal documents",
          description:
            "Enforcing strict Zod output contracts and building synthetic test cases (`pdfkit`) plus an automated `run-evals.ts` benchmark ensured consistent edge-case handling across noisy scans.",
        },
      ],
      learnings: [
        "Automated eval scripts over synthetic sample documents catch policy-reasoning regressions far faster than manual spot-checks.",
      ],
      nextSteps: [
        "Add batch claim queue processing with audit-trail export for claims adjusters.",
      ],
    },
  },
  {
    id: "ml-vlsi-gnn",
    numberId: "07",
    title: "GNN-RE — Netlist Reverse Engineering",
    completedDate: "2026-07",
    description:
      "Graph Neural Network (GraphSAINT) framework for functional reverse engineering of unstructured gate-level Verilog netlists, automatically classifying sub-circuits such as adders, multipliers, and comparators.",
    features: [
      "Perl & Python parsing pipeline converting unstructured gate-level Verilog netlists into directed graphs",
      "Sub-circuit boundary identification and classification (Adders, Multipliers, Subtractors, Comparators, Control Logic)",
      "GraphSAINT inductive graph learning implemented over 37 original Verilog circuit designs (TCAD '21)",
      "TensorFlow & PyTorch pipeline with reproducible YAML hyperparameter configs",
    ],
    tags: ["Graph Neural Networks", "VLSI", "Python", "PyTorch", "TensorFlow", "Verilog", "Machine Learning"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/gnn-re.png",
    bannerImage: "/projects/gnn-re.png",
    links: {
      github: "https://github.com/DharunSA/GNN-RE-Netlist",
    },
    caseStudySections: {
      overview:
        "**GNN-RE** implements a Graph Neural Network platform based on the TCAD '21 methodology for functional reverse engineering of gate-level VLSI circuits. Across **37 original Verilog designs**, Perl and Python scripts parse flattened netlists into directed circuit graphs, and **GraphSAINT** classifies functional sub-blocks including adders, multipliers, subtractors, comparators, and control logic.",
      metrics: [
        { label: "Dataset", value: "37 Verilog Designs" },
        { label: "Architecture", value: "GraphSAINT GNN" },
        { label: "Domain", value: "Hardware Security" },
        { label: "Stack", value: "Python / TF / PyTorch" },
      ],
      problem:
        "Flattened gate-level netlists stripped of hierarchy or module names are notoriously difficult to inspect manually for hardware security auditing, and rule-based subgraph matching breaks down under synthesis optimizations.",
      architecture: {
        summary:
          "Gate-level Verilog designs are parsed via Perl and Python scripts into directed graph node/edge tensors and fed into a GraphSAINT GNN classifier configured via `TCAD.yml` to identify sub-circuit boundaries and arithmetic/control functions.",
        mermaid: `flowchart LR
  Verilog["37 Gate-Level Verilog Designs"] --> Parser["Perl + Python Netlist Parser"]
  Parser --> Graph["Directed Circuit Graph"]
  Graph --> GNN["GraphSAINT GNN (TCAD.yml)"]
  GNN --> Classes["Adders / Multipliers / Comparators / Control"]`,
      },
      challenges: [
        {
          title: "Encoding circuit topology without losing gate semantics",
          description:
            "Designing node features that capture gate type, fan-in/fan-out degree, and local neighborhood structure allowed GraphSAINT to distinguish functionally different sub-circuits even after logic synthesis.",
        },
      ],
      learnings: [
        "Representing hardware netlists as directed graphs makes structural ML naturally invariant to arbitrary gate/wire naming.",
      ],
      nextSteps: [
        "Evaluate generalization across larger synthesized benchmark circuits and unseen standard cell libraries.",
      ],
    },
  },
  {
    id: "uav-iot-drl",
    numberId: "08",
    title: "UAV-IoT Energy Harvesting (DDQN)",
    completedDate: "2026-07",
    description:
      "Deep Reinforcement Learning framework using Double DQN for joint Wireless Power Transfer (WPT) and data collection via UAVs in IoT networks, achieving perpetual sensor sustainability.",
    features: [
      "Double Deep Q-Network (DDQN) agent with potential-based reward shaping, target network, and large replay buffer",
      "Joint Friis free-space Wireless Power Transfer (WPT) & Wireless Information Transfer (WIT) MDP model",
      "Multi-seed evaluation harness outperforming brute-force TSP & heuristic patrol baselines across 10 random geometries",
      "Prevents ground sensor batteries from dropping below the 25% emergency threshold while maximizing throughput",
    ],
    tags: ["Python", "PyTorch", "Deep RL (DDQN)", "IoT", "Machine Learning"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/uav-iot-drl.png",
    bannerImage: "/projects/uav-iot-drl.png",
    links: {
      github: "https://github.com/DharunSA/UAV-IoT-Energy-Harvesting-DRL",
    },
    caseStudySections: {
      overview:
        "A Deep Reinforcement Learning simulation and IEEE-paper methodology implementing a **Double Deep Q-Network (DDQN)** controller for an airborne UAV base station. The UAV balances **Wireless Power Transfer (WPT)** using a directional Friis free-space model with **Wireless Information Transfer (WIT)** data collection across distributed ground IoT sensors.",
      metrics: [
        { label: "Algorithm", value: "Double DQN" },
        { label: "Safety Floor", value: "> 25% Battery Kept" },
        { label: "Benchmarks", value: "10 Random Seeds" },
        { label: "Baseline", value: "Beats TSP Patrol" },
      ],
      problem:
        "Battery-constrained IoT sensor fields fail prematurely if a mobile UAV optimizes purely for shortest-path travel (like TSP) without dynamically prioritizing energy-starved nodes.",
      architecture: {
        summary:
          "`train.py` optimizes the DDQN agent with reward scaling and experience replay inside the WPT/WIT MDP environment, saving converged weights (`uav_drone_model.pth`) evaluated via `multi_seed_eval.py` and `save_results.py`.",
        mermaid: `flowchart LR
  Env["IoT Sensor Field (Battery + Buffers)"] -->|"State Vector"| Agent["PyTorch DDQN Agent"]
  Agent -->|"Trajectory + WPT/WIT Action"| Env
  Env -->|"Potential-Shaped Reward"| Replay["Replay Buffer & Target Net"]
  Replay --> Agent
  Agent --> Eval["Multi-Seed Eval vs TSP Baseline"]`,
      },
      challenges: [
        {
          title: "Mitigating Q-learning mode collapse over long horizons",
          description:
            "Combining Double DQN target networks, large replay buffers, and potential-based reward shaping enabled stable closed-loop patrol trajectories that maintained healthy sawtooth sensor charging profiles.",
        },
      ],
      learnings: [
        "Potential-based reward shaping guides long-horizon spatial policies cleanly without distorting optimal battery-sustainability objectives.",
      ],
      nextSteps: [
        "Extend the MDP state space to multi-UAV cooperative energy-harvesting fleets.",
      ],
    },
  },
  {
    id: "zynq-aes-accelerator",
    numberId: "09",
    title: "Zynq-7000 AES-128 Hardware Accelerator",
    completedDate: "2026-07",
    description:
      "Hardware-accelerated cryptographic platform on the Xilinx Zynq-7000 SoC combining a custom Vitis HLS C++ AES-128 IP core with 128-bit AXI-DMA for high-speed image, video, and text encryption.",
    features: [
      "Custom AES-128 IP Core written in C++ and synthesized to FPGA logic via Vitis HLS",
      "128-bit AXI-DMA over AXI4-Stream for single-cycle 16-byte block transfers without CPU bottlenecks",
      "AXI4-Lite control interface for secret key setup and payload length configuration",
      "Supports real-time encryption & decryption of high-resolution images, video files, and UTF-8 text",
    ],
    tags: ["C++", "Verilog", "Python", "Edge AI"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/zynq-aes.png",
    bannerImage: "/projects/zynq-aes.png",
    links: {
      github: "https://github.com/DharunSA/Zynq-AES-Accelerator",
    },
    caseStudySections: {
      overview:
        "A hardware-software co-design security platform built on the **Xilinx Zynq-7000 SoC** that offloads AES-128 encryption and decryption from the ARM Processing System (PS) to a custom **Vitis HLS C++** IP core inside FPGA Programmable Logic (PL), fed at full 128-bit block width through **AXI-DMA**.",
      metrics: [
        { label: "Target SoC", value: "Xilinx Zynq-7000" },
        { label: "Cipher", value: "AES-128 (Enc/Dec)" },
        { label: "Data Bus", value: "128-bit AXI4-Stream" },
        { label: "Control Bus", value: "AXI4-Lite" },
      ],
      problem:
        "Pure-CPU software AES encryption consumes significant ARM cycles and introduces latency when processing bulk multimedia streams such as images and video.",
      architecture: {
        summary:
          "The ARM Processing System configures keys over AXI4-Lite while AXI-DMA streams 128-bit payload blocks from DDR memory through AXI4-Stream directly into the HLS-synthesized AES-128 IP core and back.",
        mermaid: `flowchart LR
  PS["ARM Processing System (PS)"] -->|"AXI4-Lite (Key & Size)"| IP["Vitis HLS AES-128 Custom IP"]
  PS <-->|"Memory Bus"| DDR[("DDR Memory")]
  DDR <-->|"128-bit AXI-DMA (AXI4-Stream)"| IP`,
      },
      challenges: [
        {
          title: "Matching DMA bus width to AES block geometry",
          description:
            "Aligning the AXI Direct Memory Access data path to 128 bits matched the native 16-byte AES state matrix, enabling zero-stall block streaming.",
        },
      ],
      learnings: [
        "Decoupling control planes (AXI4-Lite) from high-throughput bulk streaming planes (AXI4-Stream + DMA) is key to FPGA accelerator throughput.",
      ],
      nextSteps: [
        "Extend the HLS IP core to support pipelined GCM authenticated encryption mode.",
      ],
    },
  },
  {
    id: "wireless-diversity-sim",
    numberId: "10",
    title: "Wireless Diversity Simulator",
    completedDate: "2026-07",
    description:
      "Python Monte Carlo link-level simulator evaluating Selection Combining (SC), Maximal Ratio Combining (MRC), and Equal Gain Combining (EGC) over Rayleigh fading and AWGN channels.",
    features: [
      "Vectorized NumPy Monte Carlo simulation across millions of BPSK bits over Rayleigh fading + AWGN",
      "Benchmarks SC, MRC, and EGC against single-antenna (No Diversity) baselines",
      "Evaluates Bit Error Rate (BER), Diversity Gain, Channel Capacity, and Outage Probability",
      "Generates publication-ready logarithmic BER vs. SNR and Diversity Gain plots",
    ],
    tags: ["Python", "NumPy"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/wireless-diversity.png",
    bannerImage: "/projects/wireless-diversity.png",
    links: {
      github: "https://github.com/DharunSA/Wireless-Diversity-Simulator",
    },
    caseStudySections: {
      overview:
        "A link-level wireless communications simulator written in **Python, NumPy, Matplotlib, and Jupyter** that models multi-antenna receive diversity techniques—**Selection Combining (SC)**, **Maximal Ratio Combining (MRC)**, and **Equal Gain Combining (EGC)**—under Rayleigh multipath fading and AWGN noise.",
      metrics: [
        { label: "Techniques", value: "SC / MRC / EGC" },
        { label: "Channel", value: "Rayleigh + AWGN" },
        { label: "Modulation", value: "BPSK" },
        { label: "Engine", value: "Vectorized NumPy" },
      ],
      problem:
        "Evaluating multi-branch fading channel gains analytically across varying SNR regimes is error-prone without empirical Monte Carlo verification of BER, outage probability, and channel capacity.",
      architecture: {
        summary:
          "Vectorized NumPy arrays generate BPSK symbols, Rayleigh channel coefficients, and complex AWGN noise, passing received branches through SC, MRC, and EGC combiners to compute BER, capacity, and outage curves.",
        mermaid: `flowchart LR
  Bits["BPSK Bit Stream"] --> Channel["Rayleigh Fading + AWGN Branches"]
  Channel --> SC["Selection Combining (SC)"]
  Channel --> MRC["Maximal Ratio Combining (MRC)"]
  Channel --> EGC["Equal Gain Combining (EGC)"]
  SC & MRC & EGC --> Plots["BER / Capacity / Outage Plots"]`,
      },
      challenges: [
        {
          title: "Simulating millions of bits efficiently in Python",
          description:
            "Replacing Python loops with fully vectorized NumPy complex matrix operations kept multi-SNR Monte Carlo sweeps fast inside Jupyter.",
        },
      ],
      learnings: [
        "Maximal Ratio Combining consistently yields optimal SNR gain at the cost of full channel-state phase & amplitude estimation.",
      ],
      nextSteps: [
        "Add QAM modulation orders and MIMO spatial multiplexing comparisons.",
      ],
    },
  },
  {
    id: "catch-the-emojoys",
    numberId: "11",
    title: "Catch The EmoJoys",
    completedDate: "2026-07",
    description:
      "Lightweight 2D Unity reflex game developed from scratch in 48 hours during Global Game Jam @ IIIT Sri City on the theme 'Emojis'.",
    features: [
      "Built end-to-end in 48 hours for Global Game Jam @ IIIT Sri City",
      "Fast-paced 2D falling-emoji reflex gameplay with score tracking and game-over states",
      "Packaged as a standalone Windows build with custom UI screens",
    ],
    tags: ["Unity"],
    status: "completed",
    featured: false,
    mockupImage: "/projects/catch-emojoys.png",
    bannerImage: "/projects/catch-emojoys.png",
    links: {
      github: "https://github.com/DharunSA/Catch_The_EmoJoys",
    },
    caseStudySections: {
      overview:
        "**Catch The EmoJoys** is a lightweight 2D arcade reflex game built from scratch in **48 hours** during Global Game Jam @ IIIT Sri City around the theme *Emojis*, packaged as a standalone Windows executable.",
      metrics: [
        { label: "Event", value: "Global Game Jam" },
        { label: "Build Time", value: "48 Hours" },
        { label: "Engine", value: "Unity 2D" },
        { label: "Platform", value: "Windows" },
      ],
      problem:
        "Designing, programming, sourcing art, and shipping a complete playable game loop within a strict 48-hour game jam window.",
      architecture: {
        summary:
          "A Unity 2D scene loop manages spawning falling emoji prefabs, player catcher physics/collisions, score multipliers, and state transitions between Home, Gameplay, and Game Over screens.",
        mermaid: `flowchart LR
  Home["Home Screen"] --> Loop["2D Spawner & Player Catcher Loop"]
  Loop -->|"Collision & Score"| HUD["Live Score & Difficulty Scaling"]
  Loop -->|"Miss Condition"| Over["Game Over Screen"]`,
      },
      challenges: [
        {
          title: "Rapid prototyping under a 48-hour deadline",
          description:
            "Scoping core reflex mechanics early left enough time for polish across the home screen, difficulty curve, and standalone Windows packaging.",
        },
      ],
      learnings: [
        "Tight scope control and immediate playtesting are the biggest multipliers in a 48-hour jam.",
      ],
      nextSteps: [
        "Export a WebGL build so visitors can play directly in the browser.",
      ],
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
