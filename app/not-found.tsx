import Link from 'next/link';
import type { Metadata } from 'next';
import { PHONE_ARIA, PHONE_DISPLAY, PHONE_TEL } from './lib/contact';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark text-brand-text px-4">
      <div className="text-center">
        <p className="font-oswald text-brand-orange text-9xl font-bold tracking-tight mb-4" aria-hidden="true">
          404
        </p>
        <h1 className="font-oswald text-3xl md:text-4xl uppercase tracking-tight text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-brand-text mb-10 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Head back to the homepage or give us
          a call.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-rugged inline-block font-oswald uppercase tracking-widest text-brand-black bg-brand-orange px-8 py-4 border-2 border-brand-orange"
            aria-label="Return to Axiom Canine homepage"
          >
            Back to Home
          </Link>
          <a
            href={PHONE_TEL}
            className="font-oswald uppercase tracking-widest text-brand-orange border border-brand-orange px-8 py-4 hover:bg-brand-orange hover:text-brand-black transition-colors inline-block"
            aria-label={PHONE_ARIA}
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  );
}
