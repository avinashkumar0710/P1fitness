import { useState } from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymData';
import type { PageId } from '../types/navigation';
import { HeroSection } from '../components/HeroSection';
import { DietChartModal } from '../components/DietChartModal';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
}

const EXPLORE_PAGES: {
  index: string;
  page: PageId;
  title: string;
  meta: string;
  description: string;
  cta: string;
}[] = [
  {
    index: '01',
    page: 'programs',
    title: 'Programs & Pricing',
    meta: '4 training tracks · ~₹1,500/mo',
    description:
      'General strength & cardio, 1-on-1 personal training, weight management, Zumba, and yoga tracks with monthly pricing.',
    cta: 'View Programs & Pricing',
  },
  {
    index: '02',
    page: 'challenges',
    title: 'Monthly Fitness Challenges',
    meta: '4 community goals · Live leaderboard',
    description:
      'Join monthly community challenges, log morning or evening sessions in your progress tracker, and climb the Raipur gym leaderboard.',
    cta: 'Join Challenges & Leaderboard',
  },
  {
    index: '03',
    page: 'timings',
    title: 'Operating Hours & Live Status',
    meta: 'Mon – Sat · Morning & Evening',
    description:
      'Check live Raipur (IST) session availability across the 6:00 AM – 11:00 AM morning window and 5:00 PM – 10:30 PM evening window.',
    cta: 'Check Weekly Timetable',
  },
  {
    index: '04',
    page: 'reviews',
    title: 'Ratings & Member Reviews',
    meta: '4.8 / 5 Google · 499 combined ratings',
    description:
      'Compare scores across Google Maps, LyfSkills, CGWebs, magicpin, and Justdial, and browse all 13 indexed individual reviews.',
    cta: 'Explore Verified Reviews',
  },
  {
    index: '05',
    page: 'gallery',
    title: 'Facility Gallery & Directories',
    meta: '5 floor spaces · 21+ public photos',
    description:
      'Inspect the air-conditioned strength floor, cardio line, personal training zone, Zumba/yoga studio, and sanitized amenities.',
    cta: 'Open Facility Gallery',
  },
  {
    index: '06',
    page: 'location',
    title: 'Location, Contact & Free Trial',
    meta: 'Medishine Hospital Rd · 6MF8+76',
    description:
      'Find directions opposite Raipur Convent School in Amlihdih / New Rajendra Nagar, copy the Google Plus Code, or prepare a trial pass.',
    cta: 'Visit or Book Free Trial',
  },
];

export function HomePage({ onNavigate, onBookTrial }: HomePageProps) {
  const [dietOpen, setDietOpen] = useState(false);

  return (
    <>
      <HeroSection onBookTrial={onBookTrial} />

      {/* Free diet chart lead magnet */}
      <section className="py-10 bg-[#fff1e9] border-b border-[#f3d6c4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-xs font-mono font-semibold text-[#e84e1b] uppercase tracking-[0.1em]">
              Free resource
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0f172a]">
              Get a Free 7-Day Diet Chart on WhatsApp
            </h2>
            <p className="text-sm text-[#475569]">
              Coach sends a starter fat-loss or muscle-gain plan. No spam, ever.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDietOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Get Free Diet Chart</span>
          </button>
        </div>
      </section>

      <DietChartModal open={dietOpen} onClose={() => setDietOpen(false)} />

      {/* Directory of Separate Pages */}
      <section className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
            <div className="max-w-2xl space-y-3">
              <p className="eyebrow">Explore P1 Fitness · Amlihdih, New Rajendra Nagar</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]">
                Everything You Need Before Your First Workout.
              </h2>
            </div>

            <a
              href={GYM_PROFILE.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Front Desk: {GYM_PROFILE.primaryPhoneDisplay}</span>
            </a>
          </div>

          {/* Balanced 6-card overview grid linking to each separate page */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPLORE_PAGES.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group text-left bg-[#ffffff] border border-[#dce3ec] hover:border-[#e84e1b] rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#64748b] font-mono tabular-nums">
                    {item.meta}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold leading-snug text-[#0f172a] group-hover:text-[#e84e1b] transition-colors duration-150">
                    {item.index}. {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#dce3ec] flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#e84e1b] group-hover:text-[#cf3f10]">
                    {item.cta}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#e84e1b] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

