'use client';

import Link from 'next/link';
import { ShieldCheck, Phone } from 'lucide-react';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PHONE_ARIA,
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_ARIA,
} from '@/app/lib/contact';

interface FooterProps {
  onOpenModal: () => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-brand-black py-16 border-t-2 border-brand-orange pb-28 lg:pb-16"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-brand-olive w-6 h-6" aria-hidden="true" />
            <span className="font-oswald text-xl font-bold tracking-widest text-brand-text uppercase">
              Axiom Canine
            </span>
          </div>
          <p className="text-brand-muted text-xs tracking-wider max-w-xs">
            Clear communication. Mutual respect.
          </p>
        </div>

        {/* Nav Links */}
        <nav aria-label="Footer navigation" className="flex flex-col gap-3 min-w-[160px]">
          <p className="font-oswald uppercase text-xs tracking-widest text-brand-muted mb-1">
            Services
          </p>
          <Link href="/services" className="text-brand-text hover:text-brand-orange transition-colors text-sm uppercase tracking-widest font-bold">
            All Services
          </Link>
          <Link href="/services/puppy-training" className="text-brand-text hover:text-brand-orange transition-colors text-sm uppercase tracking-widest font-bold">
            Puppy Training
          </Link>
          <Link href="/services/in-home-dog-training" className="text-brand-text hover:text-brand-orange transition-colors text-sm uppercase tracking-widest font-bold">
            In-Home Training
          </Link>
          <Link href="/services/board-and-train" className="text-brand-text hover:text-brand-orange transition-colors text-sm uppercase tracking-widest font-bold">
            Board &amp; Train
          </Link>
          <Link href="/training-issues/separation-anxiety" className="text-brand-text hover:text-brand-orange transition-colors text-sm uppercase tracking-widest font-bold">
            Separation Anxiety
          </Link>
        </nav>

        {/* Contact & CTA */}
        <div className="text-left w-full md:w-auto md:min-w-[240px]">
          <p className="font-oswald uppercase text-xs tracking-widest text-brand-muted mb-3">
            Get In Touch
          </p>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-3 text-brand-orange hover:text-white transition-colors font-oswald text-2xl font-bold uppercase tracking-widest mb-4"
            aria-label={PHONE_ARIA}
          >
            <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <address className="not-italic mb-6">
            <p className="text-brand-text text-sm uppercase tracking-widest font-bold">
              Jacksonville · Jax Beach · Ponte Vedra · Nocatee · Orange Park · Fernandina · St. Augustine · Palm Coast · Brunswick, GA
            </p>
          </address>
          <button
            type="button"
            onClick={onOpenModal}
            className="w-full sm:w-auto text-sm font-bold uppercase tracking-widest text-brand-black bg-brand-orange px-6 py-3 hover:bg-brand-orange-hot transition-colors border border-brand-orange shadow-glow"
            aria-label={PRIMARY_CTA_ARIA}
          >
            {PRIMARY_CTA_LABEL}
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center border-t border-brand-line pt-8">
        <p className="text-brand-muted text-xs tracking-widest uppercase">
          &copy; {currentYear} Axiom Canine. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
