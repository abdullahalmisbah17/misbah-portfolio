
export const personalInfo = {
  name: "Abdullah Al Misbah",
  shortName: "AM",
  role: "Full Stack Web Developer",
  location: "Dhaka, Bangladesh",
  email: "abdullahalmisbah17@gmail.com",
  phone: "01607578220",
  whatsapp: "8801607578220",
  github: "https://github.com/abdullahalmisbah17",
  linkedin: "https://linkedin.com/in/abdullah-al-misbah-80212841a",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Shadcn UI",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    category: "Tools & Others",
    items: ["Git", "GitHub", "WordPress"],
  },
];

export const projects = [
  {
    title: "CorporX",
    description:
      "A modern web project focused on building a polished and responsive user experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: personalInfo.github,
    status: "Project",
  },
  {
    title: "E-commerce Platform",
    description:
      "An e-commerce application with product management and database integration.",
    tech: ["Next.js", "Supabase", "TypeScript"],
    github: personalInfo.github,
    status: "Project",
  },
  {
    title: "Todo Application",
    description:
      "A task management application with CRUD functionality and a modern interface.",
    tech: ["Next.js", "Shadcn UI", "Supabase"],
    github: personalInfo.github,
    status: "Project",
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
