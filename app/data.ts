export const GITHUB = "https://github.com/mohamedbashirnux";
export const LINKEDIN = "https://www.linkedin.com/in/mohamed-bashir-244365251/";
export const EMAIL = "mohamedbashirnuh@gmail.com";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
};

export const projects: Project[] = [
  {
    title: "Streak",
    description:
      "A habit engine built on my own philosophy — commit to good habits, kill bad ones, and keep the streak alive one day at a time.",
    tags: ["TypeScript", "React", "CSS"],
    github: `${GITHUB}/Streak`,
  },
  {
    title: "Disease Predictor",
    description:
      "Machine-learning web app that predicts diseases from symptoms — a data science project taken all the way from model to deployed product.",
    tags: ["Python", "Machine Learning", "Vercel"],
    github: `${GITHUB}/Disease-Predictor-`,
    live: "https://disease-predictor-kappa.vercel.app",
  },
  {
    title: "Security Learn",
    description:
      "An interactive platform for learning security fundamentals hands-on, deployed and open to anyone who wants to level up.",
    tags: ["TypeScript", "React", "CSS"],
    github: `${GITHUB}/security-learn-`,
    live: "https://security-learn-inky.vercel.app",
  },
  {
    title: "TrackShips",
    description:
      "A monitoring project aimed at tracking ships engaged in illegal fishing in Somali waters — technology applied to a problem that matters at home.",
    tags: ["Geospatial", "Monitoring"],
    github: `${GITHUB}/TrackShips`,
  },
  {
    title: "Quiz Management System",
    description:
      "Full-stack quiz platform for schools: a Flutter mobile app backed by a PHP/MySQL REST API with admin, teacher and student roles and instant scoring.",
    tags: ["Flutter", "Dart", "PHP", "MySQL"],
    github: `${GITHUB}/Quiz-`,
  },
  {
    title: "Refugee Camp API",
    description:
      "Humanitarian operations backend — tracks refugees, donations, food inventory and distributions for camp management, built with PHP & MySQL.",
    tags: ["PHP", "MySQL", "REST API"],
    github: `${GITHUB}/refugee-backend`,
  },
];

export const skillGroups: { label: string; skills: string[] }[] = [
  {
    label: "Mobile",
    skills: ["Flutter", "Dart", "React Native", "Expo", "Android Studio"],
  },
  {
    label: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Redux",
      "Vite",
    ],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express", "PHP", "REST APIs", "Prisma", "Firebase"],
  },
  {
    label: "Data & ML",
    skills: ["Python", "Machine Learning", "MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Tools",
    skills: ["Git", "Docker", "Linux", "Figma", "VS Code"],
  },
];

export const marqueeItems = [
  "Flutter",
  "Dart",
  "React Native",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PHP",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Prisma",
  "Python",
  "Docker",
];
