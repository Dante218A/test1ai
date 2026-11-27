import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCardProps { project: Project; onSelect: (project: Project) => void; index: number; }

export default function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  return (
    <button type="button" onClick={() => onSelect(project)} className="group text-left">
      <div className="image-zoom relative aspect-[1.28/1] overflow-hidden bg-panel">
        <img src={project.cover} alt={project.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" />
        <span className="absolute left-5 top-5 text-[10px] font-semibold tracking-[.16em] text-white/80">0{index + 1} / 06</span>
        <span className="absolute bottom-5 right-5 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-accent text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={18} /></span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5"><div><h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3><p className="mt-2 text-xs text-zinc-500">{project.type}</p></div><span className="mt-1 whitespace-nowrap text-[10px] uppercase tracking-wider text-zinc-500">{project.category}</span></div>
    </button>
  );
}