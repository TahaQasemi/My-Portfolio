import { 
  Video, 
  Film, 
  MonitorPlay, 
  Code, 
  Database, 
  Terminal, 
  Cpu, 
  Layers
} from 'lucide-react';
import { SkillCategory, ProjectItem } from './types';

export const SKILL_DATA: SkillCategory[] = [
  {
    title: "Cinematic Creation",
    skills: [
      { name: "Adobe Premiere Pro", level: "Advanced Expert", icon: Video, color: "text-purple-400" },
      { name: "After Effects", level: "Motion Graphics / VFX", icon: Layers, color: "text-indigo-400" },
      { name: "DaVinci Resolve", level: "Color Grading", icon: Film, color: "text-pink-400" },
      { name: "Sound Design", level: "Audio Mastering", icon: MonitorPlay, color: "text-cyan-400" },
    ]
  },
  {
    title: "Technical Engineering",
    skills: [
      { name: "C# Development", level: "System Architecture", icon: Code, color: "text-blue-400" },
      { name: "SQL Server", level: "Database Management", icon: Database, color: "text-emerald-400" },
      { name: "Automation", level: "Scripting & Workflow", icon: Terminal, color: "text-orange-400" },
      { name: "Software Design", level: "UI/UX Logic", icon: Cpu, color: "text-gray-200" },
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "Cinematic Showreel 2024",
    category: "Video",
    description: "A compilation of high-energy motion graphics, VFX compositing, and narrative editing for commercial clients.",
    tech: ["Premiere Pro", "After Effects", "Sound Design"],
    imageUrl: "https://picsum.photos/800/450?grayscale",
    link: "#"
  },
  {
    id: 2,
    title: "Inventory Management System",
    category: "Software",
    description: "A robust desktop application built with C# and SQL Server for tracking large-scale warehouse logistics.",
    tech: ["C#", ".NET", "SQL Server", "WPF"],
    imageUrl: "https://picsum.photos/800/451?blur=2",
    link: "https://github.com/taha-dev/inventory"
  },
  {
    id: 3,
    title: "Automated Rendering Pipeline",
    category: "Software",
    description: "Bridging the gap: A custom tool that automates Adobe Media Encoder queues using simple scripts.",
    tech: ["Python", "Adobe API", "Batch Scripting"],
    imageUrl: "https://picsum.photos/800/452?grayscale",
    link: "https://github.com/taha-dev/auto-render"
  },
  {
    id: 4,
    title: "Neon City - Short Film",
    category: "Video",
    description: "An experimental short film exploring cyberpunk aesthetics using heavy color grading and practical effects.",
    tech: ["Direction", "VFX", "Color Grading"],
    imageUrl: "https://picsum.photos/800/453?grayscale",
    link: "#"
  }
];

export const ABOUT_TEXT = `
  I am Taha, a 19-year-old technical artist based in Iran. 
  I operate at the intersection of logic and creativity. 
  While most professionals choose a lane, I built a bridge. 
  I combine the structural discipline of C# and SQL development with the fluid, 
  emotive power of high-end video production. 
  Whether optimizing a database query or frame-blending a complex transition, 
  my goal remains the same: Precision, Performance, and Impact.
`;
