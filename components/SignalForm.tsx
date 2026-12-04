'use client';

import { useState } from 'react';
import { site } from '@/data/site';

const roles = ['Producer', 'Artist', 'Producer & artist', 'Something else'];

export default function SignalForm() {
  const [form, setForm] = useState({
    alias: '',
    role: roles[0],
    link: '',
    instagram: '',
    note: '',
  });
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (status === 'sent') setStatus('idle');
    };
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`SIGNAL — ${form.alias} (${form.role})`);
    const body = encodeURIComponent(
      `Name / alias: ${form.alias}\nRole: ${form.role}\nTrack or beat: ${form.link}\nInstagram: ${form.instagram}\n\n${form.note}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  }

  const fieldClass =
    'w-full border-b border-line bg-transparent py-3 text-bone placeholder:text-smoke focus:border-bone focus:outline-none transition-colors duration-300';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <input
          required
          type="text"
          placeholder="Your name or alias"
          value={form.alias}
          onChange={update('alias')}
          className={fieldClass}
          aria-label="Your name or alias"
        />
        <select
          value={form.role}
          onChange={update('role')}
          className={`${fieldClass} bg-ink`}
          aria-label="Your role"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <input
        required
        type="url"
        placeholder="Link to your track or beat (SoundCloud, YouTube, Drive…)"
        value={form.link}
        onChange={update('link')}
        className={fieldClass}
        aria-label="Link to your track or beat"
      />
      <input
        type="text"
        placeholder="Instagram (@handle)"
        value={form.instagram}
        onChange={update('instagram')}
        className={fieldClass}
        aria-label="Instagram handle"
      />
      <textarea
        placeholder="Anything we should know? (optional)"
        rows={4}
        value={form.note}
        onChange={update('note')}
        className={fieldClass}
        aria-label="Note"
      />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="self-start border border-bone px-8 py-3 text-xs tracking-wide2 text-bone transition-colors duration-300 ease-editorial hover:bg-bone hover:text-ink"
        >
          SEND THE SIGNAL
        </button>
        {status === 'sent' && (
          <p className="text-xs text-smoke">
            Your email app should now open with the signal ready — press send there. Nothing
            happened? Write to{' '}
            <a href={`mailto:${site.email}`} className="text-bone underline underline-offset-2">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
