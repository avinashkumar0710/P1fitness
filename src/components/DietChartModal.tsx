import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymData';
import { trackEvent } from './Analytics';

interface DietChartModalProps {
  open: boolean;
  onClose: () => void;
}

const GOALS = ['Fat loss', 'Muscle gain / weight gain', 'General fitness', 'Not sure yet'] as const;

export function DietChartModal({ open, onClose }: DietChartModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<(typeof GOALS)[number]>('Fat loss');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !dialog.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog on open.
    const dialog = dialogRef.current;
    if (dialog) {
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        window.setTimeout(() => focusable[0].focus(), 0);
      }
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setName('');
      setPhone('');
      setGoal('Fat loss');
      setError(null);
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name so the coach knows who to send the plan to.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }

    setError(null);

    const message = [
      'Hi P1 Fitness Raipur, I would like a free 7-day diet chart.',
      `Name: ${trimmedName}`,
      `WhatsApp: ${digitsOnly}`,
      `Goal: ${goal}`,
    ].join('\n');

    const url = `https://wa.me/91${GYM_PROFILE.primaryPhoneDisplay.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    // Lightweight local record (per-browser) so the owner can review requests.
    try {
      const leads = JSON.parse(localStorage.getItem('p1_diet_leads') || '[]');
      leads.push({ name: trimmedName, phone: digitsOnly, goal, at: new Date().toISOString() });
      localStorage.setItem('p1_diet_leads', JSON.stringify(leads));
    } catch {
      /* ignore storage errors */
    }

    const webhook = (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim();
    if (webhook) {
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'diet-chart', name: trimmedName, phone: digitsOnly, goal }),
      }).catch(() => {});
    }

    trackEvent('diet_chart_lead');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="diet-chart-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md bg-white rounded-md shadow-xl border border-[#dce3ec] p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-[#e84e1b]">
              Free Resource
            </p>
            <h3 id="diet-chart-title" className="font-display text-2xl font-bold text-[#0f172a]">
              Get a Free 7-Day Diet Chart
            </h3>
            <p className="text-sm text-[#475569]">
              Coach will send a starter fat-loss or muscle-gain plan on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded text-[#64748b] hover:text-[#0f172a] hover:bg-[#eef2f6] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#0f172a]">
              <Check className="w-5 h-5 text-[#16a34a]" aria-hidden="true" />
              <p className="text-sm font-medium">
                Request sent. WhatsApp should open with your details — hit send to reach the coach.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error && (
              <div
                role="alert"
                className="p-3 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="diet-name" className="block text-xs font-medium text-[#1e293b]">
                Full Name
              </label>
              <input
                id="diet-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan Verma"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] placeholder-[#94a3b8] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="diet-phone" className="block text-xs font-medium text-[#1e293b]">
                WhatsApp Number
              </label>
              <input
                id="diet-phone"
                type="tel"
                required
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] placeholder-[#94a3b8] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="diet-goal" className="block text-xs font-medium text-[#1e293b]">
                Your Goal
              </label>
              <select
                id="diet-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as (typeof GOALS)[number])}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Get Diet Chart on WhatsApp</span>
            </button>

            <p className="text-xs text-[#64748b] text-center">
              We will never spam. Your number is used only to send the plan.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}