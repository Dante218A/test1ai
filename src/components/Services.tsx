import { ArrowUpRight, Check } from 'lucide-react';
import { services, steps } from '../data/mockData';

interface ServicesProps { }

export default function Services(_props: ServicesProps) {
  return (
    <>
      <section id="services" className="container-shell py-28 sm:py-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow">Что мы делаем</p><h2 className="section-title mt-5 max-w-2xl">Дизайн, который<br /><span className="text-zinc-500">работает на вас.</span></h2></div><p className="max-w-xs text-sm leading-7 text-zinc-500">Подключаемся на нужном этапе или ведем проект целиком — от первой идеи до запуска.</p></div>
        <div className="mt-16 grid gap-3 lg:grid-cols-3">{services.map((service) => <article key={service.id} className={`relative flex flex-col border p-7 transition duration-300 hover:-translate-y-1 sm:p-9 ${service.featured ? 'border-accent/60 bg-[#1d1918]' : 'border-white/10 bg-panel'}`}>
          {service.featured && <span className="absolute right-7 top-7 text-[9px] font-bold uppercase tracking-[.16em] text-accent">Популярное</span>}
          <p className="eyebrow">{service.number} / услуга</p><h3 className="mt-9 font-display text-2xl font-semibold">{service.name}</h3><p className="mt-4 min-h-[72px] text-sm leading-6 text-zinc-500">{service.description}</p>
          <div className="mt-8 border-y border-white/10 py-5"><p className="font-display text-3xl font-semibold">{service.price}</p><p className="mt-2 text-[11px] text-zinc-500">Срок: {service.duration}</p></div>
          <ul className="my-7 flex-1 space-y-4">{service.features.map((feature) => <li key={feature} className="flex gap-3 text-xs text-zinc-300"><Check size={15} className="shrink-0 text-accent" />{feature}</li>)}</ul>
          <a href="#contact" className="flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold transition hover:text-accent">Выбрать услугу <ArrowUpRight size={17} /></a>
        </article>)}</div>
      </section>
      <section id="process" className="border-y border-white/[0.07] bg-[#131315] py-24 sm:py-32"><div className="container-shell"><p className="eyebrow">Прозрачный процесс</p><h2 className="section-title mt-5 max-w-xl">От вопроса —<br />к <span className="text-zinc-500">результату.</span></h2><div className="mt-16 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step) => <div key={step.id} className="border-t border-white/15 pt-5"><span className="font-display text-4xl text-accent/70">{step.number}</span><h3 className="mt-7 text-lg font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-500">{step.description}</p></div>)}</div></div></section>
    </>
  );
}