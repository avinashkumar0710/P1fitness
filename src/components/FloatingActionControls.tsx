import { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle, Phone, X } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymData';
import type { PageId } from '../types/navigation';

interface FloatingActionControlsProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
}

const WHATSAPP_URL =
  'https://wa.me/918819811000?text=Hi%20P1%20Fitness%20Raipur%2C%20I%20would%20like%20to%20know%20about%20membership%20packages%20and%20a%20free%20trial.';

const HELP_TOPICS = [
  {
    id: 'timings',
    question: 'What are the gym timings?',
    answer:
      'Monday to Saturday: Morning 6:00 AM – 11:00 AM and Evening 5:00 PM – 10:30 PM. Sunday is closed.',
  },
  {
    id: 'fees',
    question: 'What is the monthly membership fee?',
    answer:
      'Fitness directories list starting fees around ₹1,500/month with trial options available. Call 8819811000 to confirm current packages.',
  },
  {
    id: 'location',
    question: 'Where exactly is P1 Fitness located?',
    answer:
      '2nd Floor, Medishine Hospital Road, opposite Raipur Convent School, Amlihdih, New Rajendra Nagar, Raipur (Plus Code: 6MF8+76).',
  },
  {
    id: 'classes',
    question: 'Do you have Personal Training, Zumba & Yoga?',
    answer:
      'Yes — general strength & cardio, personal training (Hindi & English), weight gain/management, Zumba, yoga, and aerobics/dance classes.',
  },
];

function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.45 18.3a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.24c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingActionControls({
  onNavigate,
  onBookTrial,
}: FloatingActionControlsProps) {
  const [helpOpen, setHelpOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string>('timings');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackError, setCallbackError] = useState<string | null>(null);

  useEffect(() => {
    if (!helpOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHelpOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [helpOpen]);

  const handleCallbackRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = callbackPhone.replace(/\D/g, '');

    if (digits.length < 10 || digits.length > 12) {
      setCallbackError('Enter a valid 10-digit mobile number.');
      return;
    }

    setCallbackError(null);
    const message = `Hi P1 Fitness Raipur, please call me back on ${digits} about membership packages and a free trial.`;
    window.open(
      `https://wa.me/918819811000?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Quick Help Popover Panel */}
      {helpOpen && (
        <div
          role="dialog"
          aria-label="P1 Fitness Quick Help"
          className="w-[calc(100vw-2.5rem)] max-w-sm bg-white border border-[#dce3ec] rounded-md shadow-xl overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#eef2f6] border-b border-[#dce3ec] flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#0f172a]">P1 Fitness Quick Help</p>
              <p className="text-xs text-[#64748b]">
                Common questions &amp; direct desk contacts
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              aria-label="Close help panel"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#475569] hover:text-[#0f172a] hover:bg-white transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-[#dce3ec] max-h-72 overflow-y-auto">
            {HELP_TOPICS.map((topic) => {
              const isExpanded = expandedId === topic.id;
              return (
                <div key={topic.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? '' : topic.id)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-[#0f172a] hover:bg-[#ffffff] transition-colors"
                  >
                    <span>{topic.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748b] shrink-0 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <p className="px-4 pb-3.5 text-xs leading-relaxed text-[#475569]">
                      {topic.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Callback number capture — opens WhatsApp with the number pre-filled */}
          <form
            onSubmit={handleCallbackRequest}
            className="px-4 py-3.5 border-t border-[#dce3ec] bg-white space-y-2"
          >
            <label
              htmlFor="help-callback-phone"
              className="block text-xs font-semibold text-[#0f172a]"
            >
              Prefer a callback? Leave your number
            </label>
            <div className="flex items-center gap-2">
              <input
                id="help-callback-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={callbackPhone}
                onChange={(event) => {
                  setCallbackPhone(event.target.value);
                  setCallbackError(null);
                }}
                placeholder="10-digit mobile number"
                aria-invalid={callbackError ? true : undefined}
                aria-describedby={callbackError ? 'help-callback-error' : undefined}
                className="w-full min-w-0 px-3 py-2 min-h-[40px] text-sm font-mono tabular-nums text-[#0f172a] placeholder-[#94a3b8] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Send
              </button>
            </div>
            {callbackError && (
              <p id="help-callback-error" className="text-xs text-[#b91c1c]">
                {callbackError}
              </p>
            )}
          </form>

          <div className="p-3.5 bg-[#eef2f6] border-t border-[#dce3ec] grid grid-cols-2 gap-2">
            <a
              href={GYM_PROFILE.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#0f172a] bg-white hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#e84e1b]" aria-hidden="true" />
              <span>Call Desk</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setHelpOpen(false);
                onBookTrial();
              }}
              className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors whitespace-nowrap"
            >
              Book Free Trial
            </button>

            <div className="col-span-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 pt-1 text-xs font-medium text-[#475569]">
              <button
                type="button"
                onClick={() => {
                  setHelpOpen(false);
                  onNavigate('challenges');
                }}
                className="hover:text-[#0f172a] underline underline-offset-2"
              >
                Challenges
              </button>
              <span aria-hidden="true" className="text-[#cbd5e1]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setHelpOpen(false);
                  onNavigate('calculator');
                }}
                className="hover:text-[#0f172a] underline underline-offset-2"
              >
                BMI Calculator
              </button>
              <span aria-hidden="true" className="text-[#cbd5e1]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setHelpOpen(false);
                  onNavigate('location');
                }}
                className="hover:text-[#0f172a] underline underline-offset-2"
              >
                Map &amp; Address
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating action stack: WhatsApp + Ask Help */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setHelpOpen((prev) => !prev)}
          aria-expanded={helpOpen}
          aria-label={helpOpen ? 'Close Ask Help panel' : 'Open Ask Help panel'}
          className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-full bg-[#e84e1b] hover:bg-[#cf3f10] text-white text-xs sm:text-sm font-semibold shadow-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
        >
          {helpOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Ask Help</span>
        </button>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with P1 Fitness on WhatsApp"
          title="Chat on WhatsApp (8819811000)"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
