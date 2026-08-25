import type { TechGroup, ToolkitSection } from "./types";


export const TECH_GROUPS: TechGroup[] = [
  {
    id: "I",
    code: "MODULE 01",
    title: "Interface",
    description: "Creating responsive, intuitive interfaces when the project calls for them.",
    primary: ["React", "TypeScript", "JavaScript"],
    secondary: ["Reusable Components", "State Management", "Performance", "Accessibility"],
  },
  {
    id: "II",
    code: "MODULE 02",
    title: "Engineering",
    description: "Designing scalable backend services and cloud-native applications.",
    primary: ["Go", "Java", "Python"],
    secondary: ["API Development", "Backend Architecture", "Cloud Services", "Authentication"],
  },
  {
    id: "III",
    code: "MODULE 03",
    title: "Systems",
    description: "Working closer to the operating system and low-level software.",
    primary: ["C", "C++", "Rust"],
    secondary: ["Memory Management", "Linux", "Low-Level Software", "Automation"],
  },
];

export const TOOLKIT: ToolkitSection[] = [
  { label: "Languages", items: ["C", "C++", "Java", "Python", "Go", "JavaScript", "TypeScript", "Rust"] },
  { label: "Frontend", items: ["React", "Tailwind CSS", "HTML5", "CSS3"] },
  { label: "Backend", items: ["Go", "Node.js", "REST APIs"] },
  { label: "Databases", items: ["Oracle SQL", "Firebase"] },
  { label: "Cloud", items: ["AWS"] },
  { label: "Systems", items: ["Linux", "ROS2", "Bash", "Zsh", "Docker", "Git"] },
  { label: "Tools", items: ["Zed", "WSL", "GitHub", "Figma"] },
];
