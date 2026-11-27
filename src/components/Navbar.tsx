import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps { }

export default function Navbar(_props: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [{ label: 'Работы', href: '#work' }, { label: 'Услуги', href: '#services' }, { label: 'Процесс', href: '#process' }, { label: 'Контакт', href: '#contact' }];
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl">
      <nav className="container-shell flex h-[76px] items-center justify-between">
        <a href="#home" className="font-display text-[22px] font-extrabold tracking-[-.08em]">FORMA<span className="text-accent">®</span></a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="text-[13px] text-zinc-400 transition hover:text-white">{link.label}</a>)}
        </div>
        <a href="#contact" className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-ink transition hover:bg-accent hover:text-white sm:flex">Обсудить проект <ArrowUpRight size={15} /></a>
        <button aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} className="text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>
      {menuOpen && <div className="border-t border-white/10 bg-ink px-6 py-5 md:hidden">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-4 text-sm text-zinc-300">{link.label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)} className="mt-5 inline-flex items-center gap-2 text-sm text-accent">Обсудить проект <ArrowUpRight size={16} /></a></div>}
    </header>
  );
}