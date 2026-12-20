/**
 * Personal summary, highlights and professional experience.
 */

export const hero = {
  availability: "Open to working student (Werkstudentin) and internship roles",
  headline: "I build fast, accessible web apps that people enjoy using.",
  summary:
    "M.Sc. Computer Science student at Paderborn University and full-stack developer. I turn ideas into production-ready interfaces with React, Next.js and TypeScript, and I bring a solid foundation in machine learning and IoT.",
};

export const highlights = [
  { value: "2", label: "Software internships" },
  { value: "10+", label: "Projects shipped" },
  { value: "99.2%", label: "Model accuracy (CNN)" },
  { value: "8.73", label: "B.E. CGPA / 10" },
] as const;

export const about = {
  paragraphs: [
    "I'm a Computer Science master's student at Paderborn University in Germany, focusing on software engineering, web security and data-driven systems. Before moving to Germany, I completed my B.E. in Information Science and Engineering in Bengaluru, India.",
    "During internships at Trexedia Travel Technologies and Vinidra Softech, I built a responsive flight booking application with React.js and Next.js and delivered the frontend for a government teacher training institute's website. I care about clean, maintainable code, thoughtful UI details and performance.",
    "Beyond the web, I've trained deep learning models for signature forgery detection, built an ESP32-based IoT system for safer intravenous therapy and written a control flow analysis tool for Java. I enjoy learning new technologies quickly and applying them to real problems.",
  ],
  facts: [
    { label: "Based in", value: "Paderborn, Germany" },
    { label: "Studying", value: "M.Sc. Computer Science" },
    { label: "Focus", value: "Full-stack web development" },
    { label: "Languages", value: "English (C1), German (A1), Kannada" },
    { label: "Looking for", value: "Working student or internship role" },
  ],
} as const;

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "React Developer Intern",
    company: "Trexedia Travel Technologies India Pvt. Ltd.",
    location: "India",
    period: "Feb 2025 – Apr 2025",
    type: "Internship",
    summary: "Frontend development for a travel-technology product team.",
    achievements: [
      "Developed a responsive flight booking web application with React.js and Next.js, supporting real-time search and one-way and round-trip bookings.",
      "Integrated API-based location autocomplete and dynamic rendering of flight results, improving usability for end users.",
      "Applied React hooks, component-driven architecture, routing and SPA patterns in a team setting.",
    ],
    stack: ["React.js", "Next.js", "JavaScript (ES6+)", "REST APIs", "CSS"],
  },
  {
    role: "Web Developer Intern",
    company: "Vinidra Softech",
    location: "India",
    period: "Mar 2024 – May 2024",
    type: "Internship",
    summary:
      "Built the official website for the Government Maharani Women's Teacher Training Institute (GMWTTI), Mysuru.",
    achievements: [
      "Implemented the complete frontend of the institute's official website using HTML, CSS and JavaScript.",
      "Designed responsive, user-friendly interfaces in collaboration with the development team.",
      "Delivered the website prototype, with the institute commending the professionalism and commitment shown.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive design"],
  },
];
