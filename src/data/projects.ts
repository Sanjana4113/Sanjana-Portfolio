/**
 * Projects shown in the Projects section.
 * `featured` projects appear as large cards; the rest appear in the grid below.
 * Set `demo` to a project's live website: the whole card then links to it.
 */

export const projectCategories = ["All", "Web", "AI & ML", "IoT", "Java & Tools"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  stack: string[];
  categories: ProjectCategory[];
  period?: string;
  repo?: string;
  demo?: string;
  metric?: { value: string; label: string };
  featured?: boolean;
};

const gh = (repo: string) => `https://github.com/Sanjana4113/${repo}`;

export const projects: Project[] = [
  {
    slug: "iot-iv-therapy",
    title: "IoT-Enabled Intravenous Therapy System",
    subtitle: "Published at ICIAS 2025 · KSCST-funded",
    description:
      "A smart IV drip controller that measures the drip rate, adjusts flow automatically, detects blood backflow and alerts staff before a bottle runs dry. My bachelor's final-year team project, where I led the hardware integration and firmware.",
    highlights: [
      "Closed-loop flow control: laser and LDR drop counting drives a NEMA 17 stepper valve",
      "Colour-sensor backflow detection with automatic shut-off, plus SIM800L SMS alerts",
      "Flutter app with Firebase Realtime Database for remote setup, live monitoring and notifications",
      "My role: wired the ESP32 to the sensors, stepper driver and GSM module and wrote the firmware that runs them",
    ],
    stack: ["ESP32", "C++ (Arduino)", "Flutter", "Firebase", "GSM", "Stepper control"],
    categories: ["IoT"],
    repo: gh("IoT-IV-Therapy-System"),
    featured: true,
  },
  {
    slug: "ledgerly",
    title: "Ledgerly",
    subtitle: "Personal finance tracker with bank sync",
    description:
      "A full-stack expense tracker that lets users record spending, sign in securely and import transactions directly from their bank accounts.",
    highlights: [
      "Email/password and Google sign-in; passwords stored as salted scrypt hashes",
      "Read-only bank transaction import via Enable Banking's Account Information API, with de-duplication",
      "Daily background sync with a secured Vercel Cron job, plus an admin portal for access management",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Tailwind CSS", "Vercel Cron"],
    categories: ["Web"],
    repo: gh("Expense-Management"),
    demo: "https://expense-ledgerly.vercel.app",
    featured: true,
  },
  {
    slug: "realtime-chat",
    title: "Real-Time Chat Application",
    subtitle: "Messaging with audio and video calls",
    description:
      "A full-stack chat platform with private messaging, custom rooms, user profiles, notifications and browser-based audio and video calls.",
    highlights: [
      "Peer-to-peer audio and video calls with WebRTC, using MongoDB for short-lived call signalling",
      "Private direct messages plus public rooms that expire automatically after 12 hours",
      "Registered profiles with display name, colour and avatar; browser notifications for messages and calls",
    ],
    stack: ["React", "MongoDB Atlas", "WebRTC", "Serverless APIs", "Vercel"],
    categories: ["Web"],
    repo: gh("Chat_app"),
    featured: true,
  },
  {
    slug: "signature-forgery",
    title: "Signature Forgery Detection",
    subtitle: "Deep learning for signature verification",
    description:
      "Benchmarked transfer-learning models against a custom convolutional neural network to distinguish genuine signatures from forgeries.",
    highlights: [
      "Compared ResNet50, VGG16, VGG19 and a custom CNN on the same dataset",
      "Custom CNN reached 99.2% accuracy; VGG16 was the best pretrained model at 98.6%",
      "End-to-end pipeline covering preprocessing, training and evaluation",
    ],
    stack: ["Python", "TensorFlow / Keras", "CNN", "ResNet50", "VGG16/19"],
    categories: ["AI & ML"],
    repo: gh("SignatureForgery-Detection"),
    metric: { value: "99.2%", label: "accuracy" },
    featured: true,
  },
  {
    slug: "nemotron-chat",
    title: "Nemotron Chat",
    description:
      "A responsive AI chat app that streams reasoning and answers from NVIDIA Nemotron, with Google sign-in and per-user conversation history.",
    stack: ["Next.js", "TypeScript", "Auth.js", "MongoDB", "Streaming"],
    categories: ["Web", "AI & ML"],
    repo: gh("NVIDIA-Chat"),
    demo: "https://nvidia-chat.vercel.app",
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    description:
      "A MERN task manager with JWT sessions, protected routes and private tasks that users can create, search, filter and complete.",
    stack: ["React", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    categories: ["Web"],
    repo: gh("Task-Management-App"),
    demo: "https://taskflow-sanjana-bh.vercel.app",
  },
  {
    slug: "java-cfg",
    title: "Java Control Flow Analysis",
    description:
      "Parses Java source code, builds method-level control flow graphs for loops, branches, switch and try/catch, and exports them as Graphviz DOT.",
    stack: ["Java 17", "Maven", "JavaParser", "Graphviz", "JUnit"],
    categories: ["Java & Tools"],
    repo: gh("java-control-flow-analysis"),
  },
  {
    slug: "event-management",
    title: "Event Management Platform",
    description:
      "A responsive Angular web app for discovering, searching and booking events such as festivals, conferences and expos.",
    stack: ["Angular", "TypeScript", "HTML5", "CSS3"],
    categories: ["Web"],
    repo: gh("Event-Management"),
  },
  {
    slug: "knowledge-graph",
    title: "Knowledge Graph Extraction",
    description:
      "Extracts entities and relations from text with spaCy named-entity recognition and a dependency-parse-based relation extractor.",
    stack: ["Python", "spaCy", "NLP"],
    categories: ["AI & ML"],
    repo: gh("kgcr-rag-mini-task"),
  },
  {
    slug: "pypi-checker",
    title: "PyPI Dependency Checker",
    description:
      "A command-line tool that validates pinned requirements against PyPI metadata and finds the oldest pinned release, using only the standard library.",
    stack: ["Python", "REST APIs", "CLI"],
    categories: ["Java & Tools"],
    repo: gh("Agentic-AI-Pre-test"),
  },
  {
    slug: "gmwtti",
    title: "GMWTTI Institute Website",
    description:
      "The official website frontend for the Government Maharani Women's Teacher Training Institute, built during my Vinidra Softech internship.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    categories: ["Web"],
    repo: gh("GMWTTI-Website"),
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    description:
      "A full-stack web application for securely storing and managing personal transactions.",
    stack: ["JavaScript", "PHP", "SQL"],
    categories: ["Web"],
    period: "Nov 2023 – Jan 2024",
    repo: gh("Expense-Tracker"),
  },
  {
    slug: "codsoft",
    title: "Java Programming Projects",
    description:
      "An ATM interface, number game, student management system and word counter, built during the CodSoft Java virtual internship.",
    stack: ["Java", "OOP"],
    categories: ["Java & Tools"],
    repo: gh("CODSOFT"),
  },
];
