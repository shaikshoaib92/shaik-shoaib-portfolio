export const personalInfo = {
  name: "Shaik Shoaib",
  role: "Full-Stack Developer",
  tagline: "Building digital experiences that make a difference.",
  email: "shaikshoaibdev@gmail.com",
  github: "https://github.com/shaikshoaib92",
  linkedin: "https://www.linkedin.com/in/shaik-shoaib-dev",
  twitter: "https://x.com/shaikshoaibdev",
  about: `I'm a passionate full-stack developer with experience building web applications from concept to deployment. I specialize in React, Next.js, Node.js, and other technologies. I love turning complex problems into simple, elegant solutions that users enjoy.`,
  aboutExtended: `With a strong foundation in both frontend and backend development, I bring ideas to life through clean code and thoughtful architecture. Whether it's building a real-time collaboration tool or optimizing application performance, I'm always eager to learn and take on new challenges.`,
  skills: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Nest.js", "PostgreSQL", "Nginx", "Git", "Tailwind CSS", "Docker", "WebRTC", "REST APIs", "Socket"],
};

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  webImage?: string;
  mobileImage?: string;
}

export const projects: Project[] = [
  {
    title: "Pulse",
    description:
      "A Quick video calling application built using webRTC and socket.io. It allows users to create and join video calls with a unique link.",
    techStack: ["React", "Node.js", "WebRTC", "Socket.io"],
    liveUrl: "https://pulse.example.com",
    githubUrl: "https://github.com/shaikshoaib/pulse",
    webImage: "/pulse-table.png",
    mobileImage: "/pulse-mobile.png",
  },
  // {
  //   title: "DevConnect",
  //   description:
  //     "A developer collaboration platform with real-time chat, code sharing, and project management tools. Built for teams who ship fast.",
  //   techStack: ["Next.js", "Socket.io", "PostgreSQL", "Redis"],
  //   liveUrl: "https://devconnect.example.com",
  //   githubUrl: "https://github.com/shaikshoaib/devconnect",
  //   webImage: "/projects/devconnect-web.png",
  //   mobileImage: "/projects/devconnect-mobile.png",
  // },
  // {
  //   title: "TaskFlow",
  //   description:
  //     "A minimal Kanban-style task management app with drag-and-drop, team workspaces, and real-time sync across devices.",
  //   techStack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
  //   githubUrl: "https://github.com/shaikshoaib/taskflow",
  //   webImage: "/projects/taskflow-web.png",
  //   mobileImage: "/projects/taskflow-mobile.png",
  // },
  // {
  //   title: "FinTrack",
  //   description:
  //     "Personal finance tracker with expense categorization, budget planning, and visual analytics dashboards.",
  //   techStack: ["Next.js", "Prisma", "PostgreSQL", "Chart.js"],
  //   liveUrl: "https://fintrack.example.com",
  //   githubUrl: "https://github.com/shaikshoaib/fintrack",
  //   webImage: "/projects/fintrack-web.png",
  //   mobileImage: "/projects/fintrack-mobile.png",
  // },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    role: "Software Engineer (SDE-2)",
    company: "Nabeh (Master Works Subsidiary)",
    period: "Dec 2025 — Present",
    description:
      "Architected a devloped a call processing application which allows users to get meaning-full insights from the call recordings and helps in monitoring the call quality and performance of the agents.",
    highlights: [
      "Built an STT application from scratch.",
      "Implemented real-time call analytics and reporting features.",
    ],
  },
  {
    role: "Software Engineer (SDE-1)",
    company: "Nabeh (Master Works Subsidiary)",
    period: "Mar 2025 — Dec 2025",
    description:
      "Built an LLM powered RAG application that allows users to query there documents and get answers in real-time",
    highlights: [
      "Improved the architecture of the application which helped in reducing the response data loss and improved the performance of the application",
      "Built a custom authentication and authorization microservice which supports multiple organizations and applications in one place",
    ],
  },
  {
    role: "Software Engineer (SDE-1)",
    company: "Master Works",
    period: "Jun 2023 — Feb 2025",
    description:
      "Developed and Led a Computer Vision based web application which helped in monitoring the vehicle inspection line and reduced the effort required for manual inspection",
    highlights: [
      "Shipped a production grade application from scratch",
      "Implemented Kafka cluster for real-time data processing",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Master Works",
    period: "Dec 2022 — May 2023",
    description:
      "Built and maintained web applications, collaborating with cross-functional teams to deliver high-quality software solutions.",
    highlights: [
      "Developed multiple POC's ",
    ],
  },
];
