import { SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiPostgresql, SiNginx, SiGit, SiTailwindcss, SiDocker, SiWebrtc, SiSocket } from "react-icons/si";
import { FaServer } from "react-icons/fa6";
import { IconType } from "react-icons";

export interface SkillInfo {
  icon: IconType;
  color: string;
}

export const skillIcons: Record<string, SkillInfo> = {
  JavaScript:      { icon: SiJavascript,  color: "#F7DF1E" },
  TypeScript:      { icon: SiTypescript,  color: "#3178C6" },
  React:           { icon: SiReact,       color: "#61DAFB" },
  "Next.js":       { icon: SiNextdotjs,   color: "#000000" },
  "Node.js":       { icon: SiNodedotjs,   color: "#339933" },
  "Nest.js":       { icon: SiNestjs,      color: "#E0234E" },
  PostgreSQL:      { icon: SiPostgresql,  color: "#4169E1" },
  Nginx:           { icon: SiNginx,       color: "#009639" },
  Git:             { icon: SiGit,         color: "#F05032" },
  "Tailwind CSS":  { icon: SiTailwindcss, color: "#06B6D4" },
  Docker:          { icon: SiDocker,      color: "#2496ED" },
  WebRTC:          { icon: SiWebrtc,      color: "#FF6B35" },
  "REST APIs":     { icon: FaServer,      color: "#6B7280" },
  Socket:          { icon: SiSocket,      color: "#010101" },
};
