import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface ContactFormProps { }

interface FormValues { name: string; email: string; message: string; }
interface FormErrors { name?: string; email?: string; message?: string; }

const initialValues: FormValues = { name: '', email: '', message: '' };

export default function ContactForm(_props: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = 'Укажите имя (минимум 2 символа).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Введите корректный email.';
    if (values.message.trim().length < 10) next.message = 'Расскажите немного подробнее (от 10 символов).';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus('sending');
    window.setTimeout(() => { setStatus('success'); setValues(initialValues); }, 900);
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  if (status === 'success') return <div className="flex min-h-[340px] flex-col items-start justify-center"><CheckCircle2 size={38} className="text-accent" /><h3 className="mt-6 font-display text-3xl font-semibold">Сообщение готово!</h3><p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500">Это демонстрационная форма. Подключите API или сервис отправки, чтобы получать заявки.</p><button onClick={() => setStatus('idle')} className="mt-7 text-xs font-bold text-accent">Отправить еще одно</button></div>;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className="mb-3 block text-xs text-zinc-400">Ваше имя</span><input value={values.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Как к вам обращаться?" className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition placeholder:text-zinc-700 focus:border-accent" />{errors.name && <span className="mt-2 block text-xs text-red-400">{errors.name}</span>}</label>
        <label className="block"><span className="mb-3 block text-xs text-zinc-400">Email</span><input type="email" value={values.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition placeholder:text-zinc-700 focus:border-accent" />{errors.email && <span className="mt-2 block text-xs text-red-400">{errors.email}</span>}</label>
      </div>
      <label className="block"><span className="mb-3 block text-xs text-zinc-400">Расскажите о проекте</span><textarea rows={4} value={values.message} onChange={(event) => updateField('message', event.target.value)} placeholder="Какая задача перед вами стоит?" className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm outline-none transition placeholder:text-zinc-700 focus:border-accent" />{errors.message && <span className="mt-2 block text-xs text-red-400">{errors.message}</span>}</label>
      <button disabled={status === 'sending'} className="inline-flex items-center gap-4 rounded-full bg-accent px-7 py-4 text-xs font-bold text-white transition hover:bg-orange-400 disabled:cursor-wait disabled:opacity-60">{status === 'sending' ? 'Отправляем...' : 'Отправить заявку'} <ArrowUpRight size={16} /></button>
      <p className="text-[10px] leading-5 text-zinc-600">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
    </form>
  );
}