import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Quote,
  LayoutTemplate,
  Repeat,
  Target,
  AlertTriangle,
  Compass,
  Home,
  Calendar,
  Users,
  Dog,
} from 'lucide-react';
import OpenModalButton from './components/forms/OpenModalButton';
import GoogleReviews from './components/ui/GoogleReviews';
import JsonLd from './components/seo/JsonLd';
import {
  SITE_URL,
  BUSINESS_ID,
  WEBSITE_ID,
  HOME_FAQS,
  buildFaqPageSchema,
  buildSchemaGraph,
} from './lib/schema';
import { buildPageMetadata } from './lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dog Training in Northeast Florida',
  description:
    'Dog training across Northeast Florida for reactivity, obedience, and board & train. Axiom Canine helps owners get lasting real-world results. Free consult.',
  path: '/',
});

const pillars = [
  {
    Icon: LayoutTemplate,
    title: 'Structure',
    body: 'Structure gives your dog clarity. When they know exactly what to expect, the guesswork disappears, anxiety drops, and learning finally begins.',
    stagger: 'animate-stagger-1',
  },
  {
    Icon: Repeat,
    title: 'Consistency',
    body: 'Consistency builds deep understanding. It proves to your dog that your boundaries are reliable, safe, and not up for negotiation.',
    stagger: 'animate-stagger-2',
  },
  {
    Icon: Target,
    title: 'Results',
    body: 'Results speak for themselves. We work alongside you until clarity is restored and obedience becomes second nature for your dog.',
    stagger: 'animate-stagger-3',
  },
] as const;

const services = [
  {
    href: '/services/behavior-modification',
    title: 'Behavior Modification',
    Icon: AlertTriangle,
    accent: 'text-brand-orange',
    body: 'Reactivity, aggression, and resource guarding. We work the cases other trainers turn away, at the root.',
  },
  {
    href: '/services/advanced-obedience',
    title: 'Advanced Obedience',
    Icon: Compass,
    accent: 'text-brand-olive',
    body: 'Recall, public neutrality, and off-leash reliability that still holds when you leave the driveway.',
  },
  {
    href: '/services/in-home-dog-training',
    title: 'In-Home Training',
    Icon: Home,
    accent: 'text-brand-orange',
    body: 'Sessions where the problem actually happens — your house, your yard, your neighborhood.',
  },
  {
    href: '/services/board-and-train',
    title: 'Board & Train',
    Icon: Calendar,
    accent: 'text-brand-olive',
    body: 'A structured stay that builds the foundation, then a handoff so you can keep it.',
  },
  {
    href: '/services/group-classes',
    title: 'Group Classes',
    Icon: Users,
    accent: 'text-brand-blue',
    body: 'Coached practice around real distractions, once the basics are already in place.',
  },
  {
    href: '/services/puppy-training',
    title: 'Puppy Training',
    Icon: Dog,
    accent: 'text-brand-orange',
    body: 'Manners, leash skills, and a clear picture before the bad habits have time to set.',
  },
] as const;

const homeJsonLd = buildSchemaGraph(
  {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: 'Dog Training in Northeast Florida | Axiom Canine',
    description:
      'Expert dog training across Northeast Florida. Specializing in reactivity, aggression, board & train, and owner education.',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    mainEntity: { '@id': BUSINESS_ID },
  },
  buildFaqPageSchema(HOME_FAQS)
);

export default function HomePage() {
  return (
    <div className="page-enter">
      <JsonLd data={homeJsonLd} />
      {/* ── Hero ──────────────────────────────────────── */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center pt-20 clip-slant pb-24 overflow-hidden bg-gradient-to-b from-brand-panel/20 to-brand-black"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 bg-texture opacity-40 pointer-events-none z-0" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex flex-col items-center justify-center mb-8">
            <p className="badge border border-brand-line mb-0">
              Northeast Florida
            </p>
          </div>
          <h1
            id="hero-heading"
            className="font-oswald text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] mb-8 text-white drop-shadow-2xl"
          >
            Professional Dog Training Across{' '}
            <span className="text-brand-olive">Northeast Florida</span>
          </h1>
          <p className="text-lg md:text-2xl font-light max-w-2xl mx-auto mb-12 text-brand-text leading-relaxed">
            If you&apos;re frustrated by your dog&apos;s behavior, you aren&apos;t alone. We help
            dog owners build real-world obedience through clear communication and mutual respect.
          </p>
          <OpenModalButton
            className="btn-rugged inline-flex items-center justify-center gap-3 bg-brand-panel text-white font-oswald text-xl uppercase tracking-widest px-10 py-5 border-2 border-brand-orange shadow-2xl"
            ariaLabel="Open free assessment form"
          >
            Let&apos;s Get To Work{' '}
            <ArrowRight className="w-6 h-6 text-brand-orange" aria-hidden="true" />
          </OpenModalButton>
        </div>
      </section>

      {/* ── Philosophy ────────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-dark border-b border-brand-line relative"
        aria-labelledby="philosophy-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-5 relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-brand-orange shadow-glow" aria-hidden="true" />
              <h2
                id="philosophy-heading"
                className="font-oswald text-5xl md:text-6xl font-bold uppercase tracking-tight leading-none text-brand-olive pl-6"
              >
                We don&apos;t just train the dog.
                <br />
                <span className="text-brand-orange mt-2 block">We teach the owner.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 bg-brand-panel p-8 md:p-12 border border-white/5 relative shadow-xl">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-brand-dark" aria-hidden="true" />
              <h3 className="font-oswald text-2xl uppercase tracking-widest text-brand-text mb-6">
                The Cycle of Frustration
              </h3>
              <p className="text-xl text-white font-light leading-relaxed mb-6">
                Without a clear structure, your dog makes their own rules. Without consistency, they
                never learn what&apos;s expected. And without proper follow-through, you never see
                lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ───────────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-black relative overflow-hidden"
        aria-labelledby="pillars-heading"
      >
        <div className="absolute right-0 top-0 w-1/3 h-full bg-texture opacity-10 pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-20 max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand-orange" aria-hidden="true" />
              <h2
                id="pillars-heading"
                className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive"
              >
                An <span className="text-white">Axiom</span> is a foundational truth.
              </h2>
            </div>
            <p className="text-white text-xl md:text-2xl font-light leading-relaxed mb-6">
              Real transformation doesn&apos;t come from tricks or quick fixes. It comes from
              establishing a foundation built on three essential pillars.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map(({ Icon, title, body, stagger }) => (
              <article
                key={title}
                className={`bg-brand-dark p-8 md:p-10 border border-brand-line border-t-4 border-t-brand-olive hover:border-t-brand-orange transition-colors shadow-card h-full ${stagger}`}
              >
                <Icon className="text-brand-olive w-10 h-10 mb-6" aria-hidden="true" />
                <h3 className="font-oswald text-2xl uppercase tracking-widest text-white mb-4">
                  {title}
                </h3>
                <p className="text-brand-text leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-dark border-b border-brand-line relative"
        aria-labelledby="services-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2
              id="services-heading"
              className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive mb-6"
            >
              Our Services
            </h2>
            <p className="text-brand-text text-lg leading-relaxed">
              Every dog is different. Every problem has a root. The same standard runs through
              every program — matched to the dog, the behavior, and your schedule.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ href, title, Icon, accent, body }) => (
              <Link
                key={href}
                href={href}
                className="group surface border border-brand-line hover:border-brand-orange p-8 flex flex-col h-full"
                aria-label={`Learn more about ${title}`}
              >
                <Icon className={`${accent} w-8 h-8 mb-5`} aria-hidden="true" />
                <h3 className="font-oswald text-2xl uppercase tracking-widest text-white mb-3">
                  {title}
                </h3>
                <p className="text-brand-text leading-relaxed mb-6 flex-grow">{body}</p>
                <span className="font-oswald text-sm uppercase tracking-widest text-brand-orange border-b border-brand-orange pb-1 self-start group-hover:text-white group-hover:border-white transition-colors">
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="font-oswald text-lg font-bold uppercase tracking-widest px-8 py-4 inline-flex items-center gap-3 border border-brand-line text-brand-text hover:border-brand-orange hover:text-white transition-colors"
            >
              View All Services &amp; Programs
            </Link>
          </div>
        </div>
      </section>

      {/* ── Near Me / Local trainer ───────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-black border-b border-brand-line relative"
        aria-labelledby="near-me-heading"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-brand-orange" aria-hidden="true" />
            <span className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm">
              Jacksonville &amp; Nearby
            </span>
          </div>
          <h2
            id="near-me-heading"
            className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive mb-6"
          >
            Looking for a Jacksonville Dog Trainer Near You?
          </h2>
          <p className="text-brand-text text-lg leading-relaxed mb-6">
            If you searched for dog training near me, you want a trainer who works where your dog
            actually lives — not a one-size curriculum practiced only in a quiet facility. Axiom
            Canine is a Jacksonville dog trainer serving Northeast Florida with in-home sessions,
            behavior modification, advanced obedience, and board &amp; train when immersion is the
            right fit.
          </p>
          <p className="text-brand-text text-lg leading-relaxed mb-10">
            We train across Jacksonville, the Beaches, Ponte Vedra, Nocatee, Orange Park, St.
            Augustine, and surrounding communities. Start with a free assessment and get a clear
            plan matched to your dog, your neighborhood, and your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <OpenModalButton
              className="btn-rugged bg-brand-orange text-brand-black font-oswald text-lg font-bold uppercase tracking-widest px-8 py-4 inline-flex items-center justify-center gap-3"
              ariaLabel="Request a free dog training assessment"
            >
              Free Assessment <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </OpenModalButton>
            <Link
              href="/jacksonville"
              className="font-oswald text-lg font-bold uppercase tracking-widest px-8 py-4 inline-flex items-center justify-center gap-3 border border-brand-line text-brand-text hover:border-brand-orange hover:text-white transition-colors"
            >
              Jacksonville Training Areas
            </Link>
          </div>
        </div>
      </section>

      {/* ── Google Reviews ────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-dark border-b border-brand-line relative"
        aria-labelledby="reviews-heading"
      >
        <div className="absolute inset-0 bg-texture opacity-10 pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2
              id="reviews-heading"
              className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive mb-6"
            >
              What Owners Are Saying
            </h2>
            <p className="text-brand-text text-lg leading-relaxed">
              Real Google reviews from Jacksonville-area dog owners who trained with Axiom Canine.
              Proximity and reviews matter for local search — if we helped your dog, a short Google
              review helps other owners find structured training nearby.
            </p>
          </div>
          <GoogleReviews />
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-brand-dark border-b border-brand-line"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="home-faq-heading"
            className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive mb-12 text-center"
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-2">
            {HOME_FAQS.map((item) => {
              const question = 'question' in item ? item.question : item.q;
              const answer = 'question' in item ? item.answer : item.a;
              return <HomeFaqItem key={question} question={question} answer={answer} />;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function HomeFaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="faq-item group">
      <summary className="faq-summary">
        <span>{question}</span>
        <span
          className="text-brand-orange font-bold text-2xl leading-none group-open:rotate-45 transition-transform shrink-0"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <div className="faq-body">{answer}</div>
    </details>
  );
}
