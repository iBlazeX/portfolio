import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    slug: "ros2-diagnostics",
    title: "ROS2 Diagnostic Monitoring System",
    year: 2026,
    category: "Systems",
    summary: "Collect, publish, and visualize diagnostics across robotic systems.",
    description:
      "A ROS2-based diagnostic monitoring system for collecting, publishing, and visualizing diagnostics across robotic systems.",
    stack: ["ROS2", "C++", "Linux"],
    accent: "red",
    status: "active",
    links: [
    { label: "GitHub", href: "https://github.com/iBlazeX/ros2-diagnostic-monitoring-framework" },

  ],
  },
  {
    slug: "rust-shell",
    title: "Rust Shell",
    year: 2026,
    category: "Systems Programming",
    summary: "A command-line shell built while exploring Rust.",
    description:
      "A command-line shell built while exploring Rust and systems programming concepts.",
    stack: ["Rust", "Linux", "Systems Programming"],
    accent: "red",
    status: "completed",
    links: [
    { label: "GitHub", href: "https://github.com/iBlazeX/shell-in-rust" },
  ],
	},
	{
  slug: "fitform",

  title: "FitForm",

  year: 2025,

  category: "AI / Computer Vision",

  summary:
    "An AI-powered fitness platform that performs real-time exercise detection, repetition counting, and form analysis using computer vision across web and mobile clients.",

  description:
    "FitForm is a full-stack fitness platform built around a Python computer vision service that detects exercises, counts repetitions, and evaluates form in real time. The system combines a MediaPipe and OpenCV inference pipeline with a Node.js backend, Firebase authentication and Firestore, a React web application, and a Flutter mobile app to deliver workout tracking, calorie estimation, user profiles, and workout history across multiple platforms.",

    stack: [
      "Python",
      "OpenCV",
      "Node.js",
      "React",
      "Firebase",
      "Flutter"
    ],

  accent: "red",

  status: "completed",

  links: [
    {
      label: "GitHub",
      href: "https://github.com/iBlazeX/FitForm"
    }
  ]
	},
	{
  slug: "picoetcher",

  title: "picoEtcher",

  year: 2025,

  category: "Industrial Systems",

  summary:
    "An industrial laser marking system that securely engraves GS1 DataMatrix codes onto railway components and provides mobile-based verification.",

  description:
    "picoEtcher is an end-to-end industrial traceability solution for railway components. The system generates GS1 DataMatrix codes, converts them into laser-ready patterns, and engraves them onto metal surfaces using Direct Part Marking (DPM). It leverages OPC UA for industrial communication and cryptographic signatures for secure, tamper-resistant identification. A companion React Native application built with Expo enables field operators to scan and verify etched DataMatrix codes directly from mobile devices.",

  stack: [
    "OPC UA",
    "React Native",
		"Expo",
    "Python",
    "GS1 DataMatrix"
  ],

  accent: "red",

  status: "completed",

  links: [
    { label: "Demo",   href: "https://pico-etcher.vercel.app/"}
  ]
	},
	{
    slug: "aws-cloud-database",
    title: "AWS Cloud Database Project",
    year: 2026,
    category: "Cloud",
    summary: "A relational database solution designed and deployed on AWS.",
    description:
      "Designed and deployed a relational database solution using AWS cloud services.",
    stack: ["AWS", "SQL"],
    accent: "red",
    status: "completed",
	},
	{
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    year: 2026,
    category: "Software",
    summary: "A software-inspired interactive engineering archive.",
    description:
      "A software-inspired interactive engineering archive built using Next.js, TypeScript, and Framer Motion.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    accent: "red",
		status: "active",
		links: [
    {
      label: "GitHub",
      href: "https://github.com/iBlazeX/portfolio"
    }
  ]
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "Systems", label: "Systems" },
  { id: "Cloud", label: "Cloud" },
  { id: "Software", label: "Software" },
  { id: "Systems Programming", label: "Systems Prog." },
] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

/** Projects whose stack includes a given technology — powers the "Used in" hover. */
export function projectsUsing(tech: string): string[] {
  const t = tech.toLowerCase();
  return PROJECTS.filter((p) => p.stack.some((s) => s.toLowerCase() === t)).map((p) => p.title);
}
