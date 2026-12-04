'use client';

import { Phone } from 'lucide-react';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PHONE_ARIA,
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_ARIA,
} from '@/app/lib/contact';

interface MobileStickyCTAProps {
  onOpenModal: () => void;
}

/**
 * Fixed bottom bar on mobile: tap-to-call + primary assessment CTA.
 * Hidden from the lg breakpoint up (the header carries the same actions).
 */
export default function MobileStickyCTA({ onOpenModal }: MobileStickyCTAProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-brand-black/95 backdrop-blur-md border-t-2 border-brand-orange safe-area-pb"
      role="complementary"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-0">
        <a
          href={PHONE_TEL}
          className="flex items-center justify-center gap-2 py-3.5 px-3 text-brand-orange font-oswald text-sm font-bold uppercase tracking-widest border-r border-brand-line active:bg-brand-panel transition-colors"
          aria-label={PHONE_ARIA}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{PHONE_DISPLAY}</span>
        </a>
        <button
          type="button"
          onClick={onOpenModal}
          className="flex items-center justify-center py-3.5 px-3 text-brand-black bg-brand-orange font-oswald text-sm font-bold uppercase tracking-widest active:bg-orange-500 transition-colors shadow-glow"
          aria-label={PRIMARY_CTA_ARIA}
        >
          {PRIMARY_CTA_LABEL}
        </button>
      </div>
    </div>
  );
}
