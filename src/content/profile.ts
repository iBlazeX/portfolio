export const PROFILE = {
  codename: "iBlaze",
  appName: "Archive",
  name: "Shubham Kumar",
  role: "Software Developer",
  location: "India",
  status: "available" as "available" | "focused" | "offline",
  statusLabel: "Open to internships & software engineering roles",
  subtitle: "Building reliable systems and thoughtful software.",
  tagline:
    "Interested in systems programming, cloud computing, robotics, and software engineering.",
  heroHeading: "Building software with precision.",
  bio: [
    "I'm a Computer Science student who enjoys understanding how software works beneath the surface. Whether it's designing backend services, experimenting with operating systems, or building interactive applications, I'm always interested in exploring how things are built and how they can be made better.",  
    "I gravitate toward projects that combine engineering with thoughtful design. I enjoy writing maintainable code, learning new technologies, and building software that's reliable, practical, and enjoyable to use.",
  ],
  interests: [
    "Open Source",
    "Cloud Infrastructure",
    "Performance",
    "Low-Level Software",
    "Developer Tooling",
    "Automation"
  ],
  currentlyLearning: ["Go", "Advanced ROS2", "Distributed Systems", "System Design"],
  education: {
    degree: "B.Tech · Computer Science",
    institution: "Vellore Institute of Technology, Chennai",
    duration: "2024 – Present",
  },
  loadout: [
    { label: "Editor", value: "Zed" },
    { label: "OS", value: "Zerolinux" },
    { label: "Shell", value: "zsh" },
    { label: "Language", value: "Rust" },
  ],
} as const;
