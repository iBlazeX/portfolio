import { Mail, GitBranch, Contact, FileDown } from "lucide-react";

export const CONTACT = {
  email: "me@iblazex.com",
  handle: "iBlaze",
  description:
    "Whether it's systems programming, agentic AI, cloud computing, or collaborating on interesting projects, feel free to reach out.",
  signoff: "End of transmission.",
} as const;

export const CHANNELS = [
  {
    label: "Email",
    value: "me@iblazex.com",
    href: "mailto:me@iblazex.com",
    icon: Mail,
    download: false,
  },
  {
    label: "GitHub",
    value: "iBlazeX",
    href: "https://github.com/iBlazeX",
    icon: GitBranch,
    download: false,
  },
  {
    label: "LinkedIn",
    value: "in/iblaze",
    href: "https://www.linkedin.com/in/iblaze",
    icon: Contact,
    download: false,
  },
  {
    label: "Résumé",
    value: "resume.pdf",
    href: "/resume.pdf",
    icon: FileDown,
    download: true,
  },
] as const;
