/**
 * Skills, education, certificates, languages and volunteering.
 */

export type SkillGroup = { title: string; icon: "code" | "layout" | "database" | "brain" | "wrench" | "sparkles"; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", icon: "code", skills: ["Java", "Python", "JavaScript", "TypeScript", "C", "PHP", "SQL"] },
  {
    title: "Web & Mobile",
    icon: "layout",
    skills: ["React.js", "Next.js", "Angular", "HTML5", "CSS3", "Tailwind CSS", "Flutter", "REST APIs", "WebRTC"],
  },
  { title: "Backend & Data", icon: "database", skills: ["Node.js", "Express", "MongoDB", "Firebase", "SQL databases", "Auth (OAuth, JWT)"] },
  { title: "Machine Learning", icon: "brain", skills: ["TensorFlow / Keras", "CNNs", "Transfer learning (ResNet, VGG)", "spaCy / NLP"] },
  { title: "Tools & Platforms", icon: "wrench", skills: ["Git & GitHub", "Maven", "Vercel", "ESP32 / IoT", "VS Code"] },
  {
    title: "Practices",
    icon: "sparkles",
    skills: ["Responsive design", "Accessibility", "Component-driven UI", "API integration", "Unit testing", "Teamwork"],
  },
];

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  grade?: string;
  details: string[];
  current?: boolean;
};

export const education: Education[] = [
  {
    degree: "M.Sc. Computer Science",
    school: "Paderborn University",
    location: "Paderborn, Germany",
    period: "Oct 2025 – present",
    current: true,
    details: [
      "Focus areas: Software Engineering, Security, and Data Science & Intelligent Systems",
      "Coursework: Web Security, Machine Learning, Designing Code Analyses for Large-Scale Software Systems, Data-Driven Innovation",
    ],
  },
  {
    degree: "B.E. Information Science and Engineering",
    school: "Global Academy of Technology",
    location: "Bengaluru, India",
    period: "2021 – 2025",
    grade: "CGPA 8.73 / 10",
    details: ["Final project: IoT-Enabled Intravenous Therapy System (ESP32, Flutter, Firebase)"],
  },
  {
    degree: "Pre-University Certificate (PCMC)",
    school: "MES Kishore Kendra PU College",
    location: "Bengaluru, India",
    period: "2019 – 2021",
    grade: "86.16%",
    details: ["Physics, Chemistry, Mathematics and Computer Science"],
  },
];

export const certificates = [
  {
    year: "2025",
    title: "Conference paper, ICIAS 2025",
    detail: "IoT-Enabled Intravenous Therapy System: Flow Control, Backflow Prevention, and Automated Alerts",
  },
  { year: "2025", title: "KSCST student project grant", detail: "Karnataka State Council for Science and Technology" },
  { year: "2025", title: "Hack-A-League 3.0", detail: "24-hour national-level hackathon" },
  { year: "2024", title: "Deep Learning Certification", detail: "Global Academy of Technology, Bengaluru" },
  { year: "2023", title: "Java Programming", detail: "Virtual internship, CodSoft" },
  { year: "2023", title: "IBM Z Datathon", detail: "Global hackathon" },
] as const;

export const languages = [
  { name: "English", level: "Professional (C1)", proficiency: 90 },
  { name: "German", level: "Beginner (A1), learning", proficiency: 25 },
  { name: "Kannada", level: "Native", proficiency: 100 },
] as const;

export const volunteering = {
  year: "2024",
  title: "Volunteer, “Chhote Scientists”",
  detail: "Taught hands-on science to school children.",
} as const;
