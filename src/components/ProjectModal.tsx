import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Project } from '../types/portfolio';

interface ProjectModalProps { project: Project | null; onClose: () => void; }

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = ''; };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-8" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <article className="modal-panel relative my-auto w-full max-w-5xl overflow-hidden border border-white/10 bg-panel">
        <button onClick={onClose} aria-label="Закрыть" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 transition hover:bg-accent"><X size={18} /></button>
        <div className="relative h-[260px] sm:h-[440px]"><img src={project.cover} alt={project.title} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-panel/80 to-transparent" /><div className="absolute bottom-7 left-6 sm:bottom-10 sm:left-10"><p className="eyebrow">{project.category} · {project.year}</p><h2 className="mt-3 font-display text-4xl font-semibold tracking-[-.06em] sm:text-6xl">{project.title}</h2></div></div>
        <div className="grid gap-10 p-6 sm:grid-cols-[.7fr_1.3fr] sm:p-10">
          <div><p className="text-sm leading-7 text-zinc-300">{project.description}</p><a href="#contact" onClick={onClose} className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-accent">Обсудить похожий проект <ArrowUpRight size={15} /></a></div>
          <div className="space-y-7">{[{ title: 'Задача', text: project.challenge }, { title: 'Решение', text: project.solution }, { title: 'Результат', text: project.result }].map((item) => <div key={item.title} className="border-t border-white/10 pt-4"><h3 className="text-xs font-bold uppercase tracking-widest text-accent">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p></div>)}</div>
        </div>
        <div className="grid gap-2 px-6 pb-6 sm:grid-cols-2 sm:px-10 sm:pb-10">{project.gallery.map((image) => <img key={image} src={image} alt={project.title + ' — деталь проекта'} loading="lazy" className="aspect-[1.4/1] w-full object-cover" />)}</div>
      </article>
    </div>
  );
}