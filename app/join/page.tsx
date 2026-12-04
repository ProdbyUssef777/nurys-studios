export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';
import SignalForm from '@/components/SignalForm';
import DemoInboxForm from '@/components/DemoInboxForm';
import { config } from '@/lib/nurys-cms';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Send a signal',
  description:
    'Producers and artists: send NURYS STUDIOS a track or a beat and a way to reach you.',
};

export default function JoinPage() {
  return (
    <div className="px-6 py-32 md:px-10 md:py-40">
      <div className="mx-auto max-w-edge">
        <Reveal>
          <h1 className="max-w-3xl font-display text-display-lg font-bold leading-[0.95] tracking-tightest text-balance">
            Send a signal.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/70 md:text-lg">
            Producer, artist, or somewhere in between? Drop one link to your best track or beat.
            If it moves us, we&rsquo;ll find you.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <ul className="max-w-sm space-y-4 text-sm text-bone/70">
              <li>One link is enough: SoundCloud, YouTube, Drive or Spotify.</li>
              <li>Tell us who you are and where to reach you.</li>
              <li>No pitch deck needed. Let the sound speak first.</li>
            </ul>
          </Reveal>
          <Reveal>
            {config() && process.env.NURYS_ENABLE_DEMO_INBOX === 'true' && <div className="mb-12 border-b border-line pb-12"><DemoInboxForm /><h2 className="mt-10 text-sm text-smoke">Or send by email:</h2></div>}
            <SignalForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
