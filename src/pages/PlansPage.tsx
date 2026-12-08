import { ArrowRight, Check, Phone } from 'lucide-react';
import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { GYM_PROFILE } from '../data/gymData';
import type { PageId } from '../types/navigation';

interface PlansPageProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

interface PlanCard {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  summary: string;
  inclusions: string[];
  cta: string;
}

const PLANS: PlanCard[] = [
  {
    id: 'floor',
    name: 'Standard Floor Membership',
    price: GYM_PROFILE.startingFeeDisplay,
    priceNote: 'starting / month',
    summary:
      'Full access to the air-conditioned training floor across the Monday–Saturday morning and evening windows.',
    inclusions: [
      'Air-conditioned strength & free-weight floor',
      'Commercial cardio treadmills',
      'Clean workout zones & sanitized restrooms',
      'General floor-trainer assistance in Hindi & English',
      'Flexible batches: 6:00–11:00 AM or 5:00–10:30 PM',
    ],
    cta: 'Book Free Trial',
  },
  {
    id: 'multi-month',
    name: 'Multi-Month Membership',
    price: 'Quarterly · Half-yearly · Annual',
    priceNote: 'package confirmed at reception',
    summary:
      'Longer cycles carry a better effective monthly value than single-month renewals, and can be held during planned travel.',
    inclusions: [
      'Everything in the Standard Floor Membership',
      'Better effective monthly rate than one-month renewals',
      'Renewal handled at reception or on WhatsApp 2–3 days early',
      'Travel / medical hold review with advance notice',
      'Same modern floor, no long lock-in contract',
    ],
    cta: 'Ask for Multi-Month Rates',
  },
  {
    id: 'personal-training',
    name: 'Personal Training (1-on-1)',
    price: 'Priced separately',
    priceNote: 'by weekly sessions & trainer slot',
    summary:
      'A dedicated coach for posture, lifting form and a weekly split built around fat loss, strength or healthy weight gain.',
    inclusions: [
      'Dedicated 1-on-1 coach in Hindi & English',
      'Posture and lifting-form supervision every session',
      'Customized weekly split for your goal',
      'Scheduled workout slots outside peak crowd',
      'Upgrade from a floor membership at any point',
    ],
    cta: 'Inquire About Personal Training',
  },
  {
    id: 'group-studio',
    name: 'Group Studio Add-on',
    price: 'Add-on',
    priceNote: 'to an active membership',
    summary:
      'Zumba, yoga and aerobics / dance-fitness batches on a fixed daily slot, alongside your regular floor access.',
    inclusions: [
      'Zumba and dance-fitness batches',
      'Yoga & mobility sessions',
      'Aerobics classes',
      'Fixed-time batch with 24-hour slot switching',
      'No separate floor membership needed',
    ],
    cta: 'Book Free Trial',
  },
];

export function PlansPage({ onNavigate, onBookTrial, onSelectProgramForTrial }: PlansPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Plans & Pricing" onNavigate={onNavigate} />

      <section className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="eyebrow">Membership Plans · Amlihdih, New Rajendra Nagar</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]">
              Simple Plans. Transparent Starting Rates.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              {GYM_PROFILE.pricingNote}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {PLANS.map((plan) => (
              <article
                key={plan.id}
                className="bg-white border border-[#dce3ec] hover:border-[#e84e1b] rounded-md p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors duration-150"
              >
                <div className="space-y-5">
                  <div className="space-y-2 pb-5 border-b border-[#dce3ec]">
                    <h3 className="font-display text-2xl font-bold leading-tight text-[#0f172a]">
                      {plan.name}
                    </h3>
                    <p className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-[1.75rem] font-bold leading-none text-[#e84e1b] tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-xs font-mono text-[#64748b]">{plan.priceNote}</span>
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">{plan.summary}</p>
                  </div>

                  <ul className="space-y-2.5 text-sm text-[#1e293b]">
                    {plan.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 mt-0.5 shrink-0 text-[#e84e1b]"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    plan.id === 'personal-training'
                      ? onSelectProgramForTrial('Personal Training')
                      : onBookTrial()
                  }
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          <div className="pt-6 border-t border-[#dce3ec] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0f172a]">
                Need an exact quote for your slot?
              </p>
              <p className="text-sm text-[#475569]">
                Call the front desk to confirm current packages, multi-month rates and add-ons.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={GYM_PROFILE.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0f172a] bg-white hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors duration-150 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#e84e1b]" aria-hidden="true" />
                <span>{GYM_PROFILE.primaryPhoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onBookTrial}
                className="cta-pulse inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
