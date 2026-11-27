import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';

interface HeroProps { }

export default function Hero(_props: HeroProps) {
  return (
    <section id="home" className="relative flex min-h-[760px] items-center overflow-hidden pt-28 md:min-h-[850px]">
      <div className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[130px]" />
      <div className="container-shell relative z-10 grid items-end gap-14 pb-24 pt-20 lg:grid-cols-[1.2fr_.8fr] lg:pb-32">
        <div className="fade-up">
          <div className="mb-9 flex items-center gap-3"><span className="h-px w-8 bg-accent" /><span className="eyebrow">Независимая дизайн-студия · 2025</span></div>
          <h1 className="max-w-4xl font-display text-[clamp(3.6rem,9vw,8.4rem)] font-semibold leading-[.91] tracking-[-.085em]">Создаем<br /><span className="text-zinc-500">смысл.</span> Формируем<br />впечатление<span className="text-accent">.</span></h1>
          <div className="mt-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[330px] text-[15px] leading-7 text-zinc-400">Проектируем цифровые продукты и бренды, в которых эстетика встречается с ясной идеей.</p>
            <a href="#work" className="group inline-flex items-center gap-3 text-sm font-semibold">Смотреть проекты <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition group-hover:border-accent group-hover:bg-accent"><ArrowDown size={17} /></span></a>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="image-zoom relative ml-auto h-[410px] w-[82%] overflow-hidden rounded-sm"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" alt="Минималистичное творческое пространство" /><div className="absolute inset-0 bg-ink/10" /></div>
          <div className="absolute -bottom-7 left-0 flex items-center gap-3 bg-panel p-5"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent"><Plus size={18} /></div><div><p className="text-xs font-semibold">Идея → форма</p><p className="mt-1 text-[10px] text-zinc-500">Дизайн с намерением</p></div></div>
          <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full border border-white/15" />
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-[10px] uppercase tracking-[.25em] text-zinc-600 lg:block">Scroll to explore</div>
    </section>
  );
}