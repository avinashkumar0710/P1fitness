import { useState } from 'react';
import { ArrowRight, Award, Check } from 'lucide-react';
import { TRAINERS, type TrainerSpecialty } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface MeetOurTrainersSectionProps {
  onSelectProgramForTrial: (programTitle: string) => void;
}

const SPECIALTY_FILTERS: ('All Coaches' | TrainerSpecialty)[] = [
  'All Coaches',
  'Strength & Conditioning',
  'Weight Management',
  'Personal Training',
  'Group Studio',
];

export function MeetOurTrainersSection({
  onSelectProgramForTrial,
}: MeetOurTrainersSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All Coaches' | TrainerSpecialty>(
    'All Coaches'
  );

  const visibleTrainers =
    activeFilter === 'All Coaches'
      ? TRAINERS
      : TRAINERS.filter((trainer) => trainer.specialty === activeFilter);

  return (
    <section
      id="meet-our-trainers"
      aria-labelledby="trainers-heading"
      className="py-16 lg:py-24 bg-[#eef2f6] border-b border-[#dce3ec]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Specialty Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Meet Our Trainers · Certified Hindi &amp; English Coaching Team</p>
            <h2
              id="trainers-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]"
            >
              Knowledgeable Floor Coaches Focused on Safe Technique &amp; Real Progress.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
              Every P1 Fitness coach instructs fluently in Hindi and English across our morning and
              evening batches—guiding first-time lifters and experienced athletes alike.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter trainers by coaching specialty"
            className="flex flex-wrap items-center gap-1.5 self-start lg:self-end"
          >
            {SPECIALTY_FILTERS.map((specialty) => {
              const isActive = activeFilter === specialty;
              return (
                <button
                  key={specialty}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(specialty)}
                  className={`px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b] ${
                    isActive
                      ? 'bg-[#e84e1b] text-white'
                      : 'bg-white text-[#475569] border border-[#dce3ec] hover:border-[#e84e1b] hover:text-[#0f172a]'
                  }`}
                >
                  {specialty}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Trainer Profiles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleTrainers.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-white border border-[#dce3ec] rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#dce3ec]">
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[240px] bg-[#eef2f6] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#dce3ec]">
                    <ResilientImage
                      src={trainer.image}
                      alt={trainer.imageAlt}
                      fallbackTitle={`${trainer.name} — ${trainer.role}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-mono text-[#64748b] tabular-nums">
                        {trainer.index}. {trainer.specialty} · {trainer.experienceYears}
                      </p>
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-tight text-[#0f172a]">
                        {trainer.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#e84e1b]">{trainer.role}</p>
                      <p className="text-sm text-[#475569] leading-relaxed pt-1">
                        {trainer.bio}
                      </p>
                    </div>

                    <p className="text-xs font-mono text-[#64748b] pt-2 border-t border-[#dce3ec] tabular-nums">
                      {trainer.languages} · {trainer.batchWindow}
                    </p>
                  </div>
                </div>

                {/* Expertise Areas & Verified Certifications */}
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold text-[#0f172a]">Expertise Areas</p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569]">
                      {trainer.expertiseAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#e84e1b] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold text-[#0f172a]">Certifications</p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569]">
                      {trainer.certifications.map((cert) => (
                        <li key={cert} className="flex items-start gap-2">
                          <Award
                            className="w-3.5 h-3.5 text-[#0f172a] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#ffffff] border-t border-[#dce3ec] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#64748b]">
                  Lead Track: <span className="text-[#0f172a] font-medium">{trainer.programMatch}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProgramForTrial(trainer.programMatch)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                >
                  <span>Book Session / Trial Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
