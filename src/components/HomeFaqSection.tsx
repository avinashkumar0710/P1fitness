import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import {
  GYM_PROFILE,
  HOME_FAQS,
  type FaqCategory,
  type GymFaqItem,
} from '../data/gymData';
import type { PageId } from '../types/navigation';

interface HomeFaqSectionProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle?: string) => void;
}

const FAQ_CATEGORIES: ('All Topics' | FaqCategory)[] = [
  'All Topics',
  'Memberships & Renewals',
  'Batch Changes & Timings',
  'Personal Training',
  'Trials & Facilities',
];

const WHATSAPP_FAQ_URL =
  'https://wa.me/918819811000?text=Hi%20P1%20Fitness%20Raipur%2C%20I%20have%20a%20question%20about%20membership%20renewal%2C%20batch%20timings%2C%20or%20personal%20training.';

export function HomeFaqSection({
  onNavigate,
  onSelectProgramForTrial,
}: HomeFaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Topics' | FaqCategory>('All Topics');
  const [openIds, setOpenIds] = useState<string[]>(['faq-renewal', 'faq-batch-change']);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'All Topics') {
      return HOME_FAQS;
    }
    return HOME_FAQS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const allVisibleOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.includes(item.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((existing) => existing !== id) : [...prev, id]
    );
  };

  const handleToggleAllVisible = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(filteredFaqs.map((item) => item.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...openIds, ...filteredFaqs.map((item) => item.id)]);
      setOpenIds(Array.from(merged));
    }
  };

  const handleFaqAction = (faq: GymFaqItem) => {
    if (faq.actionType === 'personal-training') {
      onSelectProgramForTrial('Personal Training');
    } else if (faq.actionType === 'trial') {
      onSelectProgramForTrial();
    } else if (faq.actionType === 'timings') {
      onNavigate('timings');
    } else if (faq.actionType === 'calculator') {
      onNavigate('calculator');
    }
  };

  return (
    <section
      id="homepage-faq"
      aria-labelledby="homepage-faq-heading"
      className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column: Heading + Self-Service Desk Info */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 bg-white border border-[#e84e1b] rounded-md p-6 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <div className="space-y-3">
              <p className="eyebrow">Frequently Asked Questions · Quick Answers</p>
              <h2
                id="homepage-faq-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]"
              >
                Renewals, Batch Changes &amp; Personal Training — Answered Upfront.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Get immediate answers to the most common front-desk questions without waiting on a
                phone call.
              </p>
            </div>

            <div className="pt-6 border-t border-[#dce3ec] space-y-4">
              <p className="text-xs font-semibold text-[#0f172a]">
                Still need help with a specific package or slot?
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Send a quick WhatsApp message for renewal dates or batch switches, or prepare your
                free trial pass online.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1">
                <a
                  href={WHATSAPP_FAQ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message Desk on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectProgramForTrial()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0f172a] bg-[#eef2f6] hover:bg-[#ECEEF3] border border-[#D4D8E1] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                >
                  <span>Book a Free Trial Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748b] font-mono tabular-nums">
                <a
                  href={GYM_PROFILE.primaryPhoneHref}
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#e84e1b] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{GYM_PROFILE.primaryPhoneDisplay}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>Mon–Sat · 6:00 AM–11:00 AM &amp; 5:00 PM–10:30 PM</span>
              </div>
            </div>
          </div>

          {/* Right Column: Category Tabs + Interactive Accordion */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#dce3ec]">
              <div
                role="tablist"
                aria-label="Filter FAQs by topic"
                className="flex flex-wrap items-center gap-1.5"
              >
                {FAQ_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b] ${
                        isActive
                          ? 'bg-[#e84e1b] text-white'
                          : 'bg-[#eef2f6] text-[#475569] hover:bg-[#ECEEF3] hover:text-[#0f172a]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleAllVisible}
                className="text-xs font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
              >
                {allVisibleOpen ? 'Collapse All' : 'Expand All'}
              </button>
            </div>

            <div className="divide-y divide-[#dce3ec] border-b border-[#dce3ec]">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIds.includes(faq.id);
                const panelId = `faq-panel-${faq.id}`;
                const buttonId = `faq-trigger-${faq.id}`;

                return (
                  <div key={faq.id} className="py-1">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(faq.id)}
                        className="w-full py-5 min-h-[56px] text-left flex items-start justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                      >
                        <span className="space-y-1 pr-2">
                          <span className="block text-xs font-mono text-[#64748b] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}. {faq.category}
                          </span>
                          <span className="block text-base sm:text-lg font-semibold text-[#0f172a] group-hover:text-[#e84e1b] transition-colors duration-150 leading-snug">
                            {faq.question}
                          </span>
                        </span>

                        <ChevronDown
                          className={`w-5 h-5 text-[#64748b] group-hover:text-[#0f172a] shrink-0 mt-1 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#e84e1b]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-2 sm:pr-8 space-y-3"
                      >
                        <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                          {faq.answer}
                        </p>

                        {faq.quickNote && (
                          <p className="text-xs font-mono text-[#475569] tabular-nums">
                            {faq.quickNote}
                          </p>
                        )}

                        {faq.actionType && faq.actionLabel && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => handleFaqAction(faq)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                            >
                              <span>{faq.actionLabel}</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
