import { useState } from 'react';
import { Phone } from 'lucide-react';
import { AMENITIES, GYM_PROFILE, PROGRAMS, type GymProgram } from '../data/gymData';

interface ProgramsSectionProps {
  onSelectProgramForTrial: (programTitle?: string) => void;
}

type FilterCategory = 'All' | GymProgram['category'];

const FILTER_OPTIONS: { label: string; value: FilterCategory }[] = [
  { label: 'All Programs', value: 'All' },
  { label: 'Strength', value: 'Strength' },
  { label: 'Coaching', value: 'Coaching' },
  { label: 'Group Studio', value: 'Group Studio' },
];

export function ProgramsSection({ onSelectProgramForTrial }: ProgramsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const visiblePrograms =
    activeFilter === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === activeFilter);

  return (
    <section id="programs" className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & functional segmented filter control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Programs, Facilities &amp; Pricing · Instruction in Hindi and English</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a]">
              Training Tracks Built for Beginners and Experienced Lifters.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gym programs"
            className="inline-flex items-center gap-1 p-1 bg-[#eef2f6] border border-[#dce3ec] rounded-md self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e84e1b] ${
                    isActive
                      ? 'bg-[#e84e1b] text-white font-semibold'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered program list (reference-style) */}
        <div className="mt-10 border-t border-[#dce3ec]">
          {visiblePrograms.map((program) => (
            <article
              key={program.id}
              className="py-8 grid grid-cols-[auto_1fr] gap-6 sm:gap-10 items-start border-b border-[#dce3ec]"
            >
              <span className="font-display text-[2.5rem] sm:text-[3.5rem] font-bold leading-none text-[#e84e1b] tabular-nums pt-1">
                {program.index}
              </span>

              <div className="space-y-3 min-w-0">
                <div className="flex items-center gap-2 text-xs text-[#64748b]">
                  <span>{program.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{program.sessionFit}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#0f172a]">
                  {program.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] max-w-3xl">
                  {program.summary}
                </p>

                <ul className="pt-1 space-y-1.5 text-sm text-[#1e293b]">
                  {program.focusAreas.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#e84e1b] font-mono text-xs mt-1 shrink-0"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#dce3ec]">
                  <span className="text-xs text-[#64748b]">
                    Hindi &amp; English coaching
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProgramForTrial(program.title)}
                    className="text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                  >
                    Inquire for trial
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trial CTA */}
        <div className="mt-10 flex justify-start">
          <button
            type="button"
            onClick={() => onSelectProgramForTrial()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[0.95rem] font-medium text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
          >
            Book a Free Trial Session
          </button>
        </div>

        {/* Amenities & Transparent Pricing Row */}
        <div className="mt-14 pt-12 border-t border-[#dce3ec] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Facility Amenities */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm text-[#64748b]">Amenities Highlighted in Member Listings</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f172a] mt-1">
                Clean, Air-Conditioned &amp; Sanitized Floor Standards
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {AMENITIES.map((amenity) => (
                <div key={amenity.title} className="pt-4 border-t border-[#dce3ec] space-y-1.5">
                  <h4 className="text-base font-semibold text-[#0f172a]">{amenity.title}</h4>
                  <p className="text-sm leading-relaxed text-[#475569]">{amenity.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Pricing Guide */}
          <div className="lg:col-span-5 bg-[#eef2f6] border border-[#dce3ec] rounded-md p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="text-xs text-[#64748b]">Estimated Membership Pricing</p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-4xl font-semibold text-[#0f172a] tabular-nums">
                  {GYM_PROFILE.startingFeeDisplay}
                </span>
                <span className="text-sm text-[#475569]">
                  {GYM_PROFILE.startingFeeUnit} (approx. starting fee)
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#475569]">{GYM_PROFILE.pricingNote}</p>

            <dl className="pt-4 border-t border-[#dce3ec] space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64748b]">Trial Access</dt>
                <dd className="text-[#0f172a] font-medium">Available (confirm by phone)</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64748b]">Instruction Languages</dt>
                <dd className="text-[#0f172a] font-medium">
                  {GYM_PROFILE.languages.join(' & ')}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64748b]">Direct Desk Phone</dt>
                <dd className="font-mono text-[#e84e1b] font-semibold tabular-nums">
                  {GYM_PROFILE.primaryPhoneDisplay}
                </dd>
              </div>
            </dl>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={GYM_PROFILE.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Confirm Packages by Phone</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
