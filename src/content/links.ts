import { Mail, GitBranch, Contact } from "lucide-react";

export const CONTACT = {
  email: "iblaze.x1z@gmail.com",
  handle: "iBlaze",
  description:
    "Whether it's systems programming, robotics, cloud computing, or collaborating on interesting projects — feel free to reach out.",
  signoff: "End of transmission.",
} as const;

export const CHANNELS = [
  {
    label: "Email",
    value: "iblaze.x1z@gmail.com",
    href: "mailto:iblaze.x1z@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/iBlazeX",
    href: "https://github.com/iBlazeX",
    icon: GitBranch,
  },
  {
    label: "LinkedIn",
    value: "in/subhm05",
    href: "https://in.linkedin.com/in/subhm05",
    icon: Contact,
  },
] as const;
