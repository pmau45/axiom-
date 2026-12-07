'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Phone, Menu, X, ChevronDown } from 'lucide-react';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PHONE_ARIA,
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_ARIA,
} from '@/app/lib/contact';

interface NavbarProps {
  onOpenModal: () => void;
}

interface NavLink {
  href?: string;
  label: string;
  submenu?: NavLink[];
  accent?: 'blue';
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    {
      label: 'Training',
      submenu: [
        { href: '/services', label: 'All Services' },
        { href: '/services/puppy-training', label: 'Puppy Training' },
        { href: '/services/behavior-modification', label: 'Behavior Modification' },
        { href: '/services/advanced-obedience', label: 'Advanced Obedience' },
        { href: '/philosophy', label: 'Our Philosophy' },
      ],
    },
    {
      label: 'Issues',
      submenu: [
        { href: '/training-issues/aggression', label: 'Aggression' },
        { href: '/training-issues/reactive-dog', label: 'Reactive Dogs' },
        { href: '/training-issues/leash-pulling', label: 'Leash Pulling' },
        { href: '/training-issues/separation-anxiety', label: 'Separation Anxiety' },
        { href: '/training-issues/resource-guarding', label: 'Resource Guarding' },
      ],
    },
    {
      label: 'Areas',
      submenu: [
        { href: '/jacksonville', label: 'Jacksonville' },
        { href: '/jacksonville-beach', label: 'Jax Beach' },
        { href: '/ponte-vedra', label: 'Ponte Vedra' },
        { href: '/nocatee', label: 'Nocatee' },
        { href: '/orange-park', label: 'Orange Park' },
        { href: '/st-augustine', label: 'St. Augustine' },
        { href: '/fernandina-beach', label: 'Fernandina Beach' },
        { href: '/palm-coast', label: 'Palm Coast' },
        { href: '/brunswick-ga', label: 'Brunswick, GA' },
      ],
    },
    { href: '/community', label: 'Axiom Cares', accent: 'blue' as const },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className="fixed w-full top-0 z-[70] bg-brand-black/95 backdrop-blur-md border-b border-brand-line"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 focus-visible:outline-brand-orange shrink-0 min-w-0"
          aria-label="Axiom Canine — Home"
        >
          <ShieldCheck className="text-brand-olive w-7 h-7 sm:w-8 sm:h-8 shrink-0" aria-hidden="true" />
          <span className="font-oswald text-xl xl:text-2xl font-bold tracking-[0.14em] text-white uppercase mt-1 truncate">
            Axiom <span className="text-brand-orange">Canine</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-0.5 items-center" aria-label="Main navigation">
          {navLinks.map(({ href, label, accent, submenu }) => {
            const active = href ? isActive(href) : false;
            const childActive = submenu?.some((item) => item.href && isActive(item.href)) ?? false;
            const itemActive = active || childActive;
            const itemClass = `whitespace-nowrap text-xs xl:text-sm font-bold uppercase tracking-widest px-2 py-2 transition-colors border-b-2 ${
              accent === 'blue'
                ? itemActive
                  ? 'text-brand-blue border-brand-blue'
                  : 'text-brand-text border-transparent hover:text-brand-blue hover:border-brand-blue'
                : itemActive
                  ? 'text-brand-orange border-brand-orange'
                  : 'text-brand-text border-transparent hover:text-brand-orange hover:border-brand-orange'
            }`;
            if (submenu) {
              return (
                <div key={label} className="relative group">
                  <button
                    className={`${itemClass} flex items-center gap-1 group-hover:text-brand-orange group-focus-within:text-brand-orange`}
                    aria-haspopup="true"
                  >
                    {label}
                    <ChevronDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                  <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block z-50">
                    <div className="min-w-60 border border-brand-line bg-brand-dark shadow-card py-1">
                      {submenu.map(({ href: subHref, label: subLabel }) => (
                        <Link
                          key={subHref}
                          href={subHref!}
                          className={`block px-4 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                            pathname === subHref
                              ? 'text-brand-orange bg-brand-panel'
                              : 'text-brand-text hover:text-brand-orange hover:bg-brand-panel'
                          }`}
                        >
                          {subLabel}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={href}
                href={href}
                className={itemClass}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}

          <a
            href={PHONE_TEL}
            className="ml-2 shrink-0 whitespace-nowrap text-xs xl:text-sm font-bold uppercase tracking-widest text-brand-orange border border-brand-orange px-3 py-2 hover:bg-brand-orange hover:text-brand-black transition-colors flex items-center gap-2"
            aria-label={PHONE_ARIA}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="hidden 2xl:inline">{PHONE_DISPLAY}</span>
          </a>
          <button
            onClick={onOpenModal}
            className="ml-2 shrink-0 whitespace-nowrap text-xs xl:text-sm font-bold uppercase tracking-widest text-brand-black bg-brand-orange px-3 xl:px-4 py-2 hover:bg-brand-orange-hot transition-colors border border-brand-orange shadow-glow"
            aria-label={PRIMARY_CTA_ARIA}
          >
            {PRIMARY_CTA_LABEL}
          </button>
        </nav>

        {/* Mobile: prominent phone + menu toggle */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={PHONE_TEL}
            className="flex items-center gap-1.5 text-brand-orange border border-brand-orange px-2.5 py-1.5 hover:bg-brand-orange hover:text-brand-black transition-colors"
            aria-label={PHONE_ARIA}
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-oswald text-xs font-bold uppercase tracking-wider">
              Call
            </span>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-brand-text hover:text-brand-orange transition-colors p-2"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <X className="w-8 h-8" aria-hidden="true" />
            ) : (
              <Menu className="w-8 h-8" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-brand-dark border-b-2 border-brand-orange absolute w-full left-0 flex flex-col shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto"
          role="navigation"
          aria-label="Mobile navigation"
        >
          {navLinks.map(({ href, label, accent, submenu }) => {
            const active = href ? isActive(href) : false;
            const accentClass = accent === 'blue'
              ? active ? 'text-brand-blue bg-brand-panel border-l-brand-blue' : 'border-l-transparent'
              : active ? 'text-brand-orange bg-brand-panel border-l-brand-orange' : 'border-l-transparent';

            if (submenu) {
              const isSubOpen = openSubmenu === label;
              return (
                <div key={label}>
                  <button
                    onClick={() => setOpenSubmenu(isSubOpen ? null : label)}
                    className={`w-full px-6 py-4 text-left font-oswald text-lg uppercase tracking-widest border-b border-brand-black transition-colors text-brand-text border-l-4 flex items-center justify-between ${
                      accentClass
                    }`}
                    aria-expanded={isSubOpen}
                  >
                    {label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${isSubOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isSubOpen && (
                    <div className="bg-brand-black">
                      {submenu.map(({ href: subHref, label: subLabel }) => (
                        <Link
                          key={subHref}
                          href={subHref!}
                          onClick={closeMenu}
                          className={`block p-5 pl-8 text-left font-oswald uppercase tracking-widest border-b border-brand-line transition-colors ${
                            pathname === subHref
                              ? 'text-brand-orange bg-brand-panel'
                              : 'text-brand-text hover:text-brand-orange hover:bg-brand-panel'
                          }`}
                        >
                          {subLabel}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={href}
                href={href!}
                onClick={closeMenu}
                className={`px-6 py-4 text-left font-oswald text-lg uppercase tracking-widest border-b border-brand-black transition-colors text-brand-text border-l-4 ${accentClass}`}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}
          <a
            href={PHONE_TEL}
            className="px-6 py-4 text-left font-oswald text-lg uppercase tracking-widest border-b border-brand-black text-brand-orange flex items-center gap-3"
            onClick={closeMenu}
            aria-label={PHONE_ARIA}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <button
            onClick={() => { onOpenModal(); closeMenu(); }}
            className="p-5 text-center font-oswald text-xl uppercase tracking-widest text-brand-black bg-brand-orange"
            aria-label={PRIMARY_CTA_ARIA}
          >
            Free Assessment
          </button>
        </div>
      )}
    </header>
  );
}
