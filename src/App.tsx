import { useState } from 'react';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import Services from './components/Services';
import ContactForm from './components/ContactForm';
import { projects } from './data/mockData';
import type { Project, ProjectCategory } from './types/portfolio';

const filters: ProjectCategory[] = ['Все', 'Веб-дизайн', 'Брендинг'];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Все');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const visibleProjects = activeFilter === 'Все' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <section id="work" className="container-shell pb-28 pt-16 sm:pb-36">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow">Избранные проекты / 2023—25</p><h2 className="section-title mt-5">Меньше шума.<br /><span className="text-zinc-500">Больше смысла.</span></h2></div><p className="max-w-xs text-sm leading-7 text-zinc-500">Каждый проект — отдельная история, построенная вокруг людей, контекста и точной идеи.</p></div>
          <div className="mt-12 flex flex-wrap gap-2">{filters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={`rounded-full border px-5 py-2.5 text-xs transition ${activeFilter === filter ? 'border-white bg-white text-ink' : 'border-white/15 text-zinc-400 hover:border-white/50 hover:text-white'}`}>{filter}</button>)}</div>
          <div className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onSelect={setSelectedProject} />)}</div>
        </section>
        <Services />
        <section id="contact" className="container-shell py-28 sm:py-36"><div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Есть идея?</p><h2 className="section-title mt-5">Давайте<br /><span className="text-zinc-500">создадим</span><br />что-то важное<span className="text-accent">.</span></h2><p className="mt-8 max-w-xs text-sm leading-7 text-zinc-500">Расскажите о задаче — мы вернемся с вопросами, идеями и следующим шагом.</p><a href="mailto:hello@forma.studio" className="mt-8 inline-flex items-center gap-2 text-sm hover:text-accent">hello@forma.studio <ArrowUpRight size={15} /></a></div><div className="border border-white/10 bg-panel p-6 sm:p-10"><ContactForm /></div></div></section>
      </main>
      <footer className="border-t border-white/[0.08] py-8"><div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><a href="#home" className="font-display text-xl font-extrabold tracking-[-.08em]">FORMA<span className="text-accent">®</span></a><p className="text-[10px] text-zinc-600">© 2025 FORMA Studio. Все права защищены.</p><div className="flex gap-4"><a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-500 transition hover:text-white"><Instagram size={17} /></a><a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-zinc-500 transition hover:text-white"><Linkedin size={17} /></a></div></div></footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}