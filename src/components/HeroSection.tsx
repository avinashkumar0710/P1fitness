import { ArrowRight, Phone } from 'lucide-react';
import { GYM_PROFILE, HERO_IMAGE } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookTrial: () => void;
}

const HERO_STATS = [
  {
    num: `${GYM_PROFILE.overallRating.toFixed(1)} / 5`,
    label: `${GYM_PROFILE.googleReviewCount} Google reviews`,
  },
  { num: '6 – 11 AM', label: 'Morning session · Mon – Sat' },
  { num: '5 – 10:30 PM', label: 'Evening session · Mon – Sat' },
  { num: GYM_PROFILE.startingFeeDisplay, label: 'Starting fee · / month' },
];

const TICKER = [
  'Strength & Cardio',
  'Personal Training',
  'Zumba & Dance Fitness',
  'Yoga & Mobility',
  'Aerobics',
  'Hindi & English Coaching',
  'Air-Conditioned Floor',
  'Amlihdih · New Rajendra Nagar',
];

export function HeroSection({ onBookTrial }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#dce3ec]">
      {/* Full-bleed hero with the reference's dark left-to-right gradient */}
      <div className="relative flex items-center overflow-hidden border-b border-[#dce3ec] min-h-[70vh] md:min-h-[84vh]">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackTitle="P1 Fitness Workout Floor — Amlihdih, Raipur"
          className="absolute inset-0 w-full h-full object-cover saturate-[0.85] contrast-[1.05]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,14,18,0.92)_0%,rgba(12,14,18,0.72)_55%,rgba(12,14,18,0.45)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-[min(1200px,92%)] mx-auto py-20">
          <div className="max-w-[680px]">
            <h1 className="font-display text-[clamp(2.1rem,8vw,5.5rem)] font-medium leading-[0.95] tracking-[0.02em] text-white">
              Air-Conditioned Strength, Cardio &amp; Coaching in Raipur.
            </h1>

            <p className="mt-3 mb-4 text-[1rem] font-medium text-[#f97316]">
              Instruction in Hindi &amp; English · Mon – Sat
            </p>

            <p className="text-[1.08rem] text-[#cbd5e1] max-w-[60ch] leading-relaxed">
              {GYM_PROFILE.landmark}. Strength, cardio, personal training, Zumba and yoga on a
              well-maintained floor with sanitized facilities.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3.5">
              <button
                type="button"
                onClick={onBookTrial}
                className="cta-pulse inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[0.95rem] font-medium text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md border border-transparent transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={GYM_PROFILE.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-[0.95rem] font-medium text-white bg-transparent hover:border-[#e84e1b] hover:text-[#f97316] border border-white/40 rounded-md transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {GYM_PROFILE.primaryPhoneDisplay}</span>
              </a>
            </div>

            <p className="mt-5 text-sm text-[#cbd5e1]">
              Plus Code{' '}
              <span className="font-mono text-white">{GYM_PROFILE.plusCode}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Divided stats strip — desktop / tablet only */}
      <div className="hidden lg:block bg-[#eef2f6] border-b border-[#dce3ec]">
        <div className="w-[min(1200px,92%)] mx-auto grid grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-6 px-5 flex flex-col border-[#dce3ec] ${
                index % 2 === 1 ? 'border-l' : ''
              } ${index < 2 ? 'border-b lg:border-b-0' : ''} ${
                index === 2 ? 'lg:border-l' : ''
              }`}
            >
              <span className="font-display text-[2.2rem] font-medium leading-none text-[#e84e1b] tabular-nums">
                {stat.num}
              </span>
              <span className="mt-1.5 text-[0.85rem] text-[#475569]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Orange service ticker */}
      <div className="marquee-strip py-3">
        <div className="marquee-track">
          {[...TICKER, ...TICKER].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-5">
              <span>{item}</span>
              <span className="opacity-75" aria-hidden="true">
                ●
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
