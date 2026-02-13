import { LucideIcon } from 'lucide-react';

export interface SkillItem {
  name: string;
  level: string;
  icon: LucideIcon;
  color: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: number;
  title: string;
  category: 'Video' | 'Software';
  description: string;
  tech: string[];
  imageUrl: string;
  link?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}