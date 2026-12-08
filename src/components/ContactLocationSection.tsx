import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { GYM_PROFILE, PROGRAMS } from '../data/gymData';
import { GymGoogleMap } from './GymGoogleMap';
import { trackEvent } from './Analytics';

interface ContactLocationSectionProps {
  preselectedProgram: string;
}

interface TrialBookingData {
  fullName: string;
  phone: string;
  session: 'Morning (6:00 AM – 11:00 AM)' | 'Evening (5:00 PM – 10:30 PM)';
  program: string;
  language: 'Hindi & English' | 'Hindi' | 'English';
}

export function ContactLocationSection({
  preselectedProgram,
}: ContactLocationSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'plusCode' | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [session, setSession] = useState<TrialBookingData['session']>(
    'Morning (6:00 AM – 11:00 AM)'
  );
  const [program, setProgram] = useState(
    preselectedProgram || PROGRAMS[0].title
  );
  const [language, setLanguage] = useState<TrialBookingData['language']>('Hindi & English');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<TrialBookingData | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setProgram(preselectedProgram);
    }
  }, [preselectedProgram]);

  const handleCopy = async (text: string, field: 'address' | 'plusCode') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so the front desk knows who to welcome.');
      return;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setFormError(null);
    setSubmittedBooking({
      fullName: trimmedName,
      phone: digitsOnly,
      session,
      program,
      language,
    });

    // Deliver the lead to the owner immediately via WhatsApp (pre-filled message).
    const waMessage = [
      'Hi P1 Fitness Raipur, I would like to book a free trial.',
      `Name: ${trimmedName}`,
      `Phone: ${digitsOnly}`,
      `Preferred session: ${session}`,
      `Program interest: ${program}`,
      `Coaching language: ${language}`,
    ].join('\n');
    const waUrl = `https://wa.me/91${GYM_PROFILE.primaryPhoneDisplay.replace(/\D/g, '')}?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Lightweight local record (per-browser) so the owner can review requests.
    try {
      const leads = JSON.parse(localStorage.getItem('p1_trial_leads') || '[]');
      leads.push({
        name: trimmedName,
        phone: digitsOnly,
        session,
        program,
        language,
        at: new Date().toISOString(),
      });
      localStorage.setItem('p1_trial_leads', JSON.stringify(leads));
    } catch {
      /* ignore storage errors */
    }

    // Optional backend webhook (Formspree / Getform / own endpoint).
    const webhook = (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim();
    if (webhook) {
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'trial',
          name: trimmedName,
          phone: digitsOnly,
          session,
          program,
          language,
        }),
      }).catch(() => {});
    }

    trackEvent('trial_lead');
  };

  return (
    <section id="location" className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header — both sentences flow on one line of copy */}
        <div className="space-y-3 mb-10">
          <p className="eyebrow">Location &amp; Contact · Amlihdih / New Rajendra Nagar</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] text-[#0f172a]">
            Visit the 2nd Floor, Opposite Raipur Convent School.{' '}
            <span className="font-sans text-sm sm:text-[15px] font-normal leading-relaxed text-[#475569]">
              Located directly on Medishine Hospital Road with easy connectivity from Amlihdih,
              New Rajendra Nagar, and Tikrapara.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left column: Location, Landmarks, Plus Code & Direct Contact */}
          <div className="lg:col-span-6 flex">
            {/* Address & Phones panel */}
            <div className="w-full bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#64748b]">Full Street Address</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(GYM_PROFILE.address, 'address')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm sm:text-base text-[#0f172a] leading-relaxed">
                  {GYM_PROFILE.address}
                </p>
              </div>

              <div className="pt-5 border-t border-[#dce3ec] grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <span className="text-xs text-[#64748b]">Google Plus Code</span>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-medium text-[#0f172a]">
                      {GYM_PROFILE.plusCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(GYM_PROFILE.plusCode, 'plusCode')}
                      aria-label="Copy Google Plus Code"
                      className="p-1.5 rounded bg-white border border-[#dce3ec] text-[#475569] hover:text-[#e84e1b] transition-colors duration-150"
                    >
                      {copiedField === 'plusCode' ? (
                        <Check className="w-3.5 h-3.5 text-[#e84e1b]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-[#64748b]">Phone Numbers</span>
                  <div className="flex flex-col gap-1 font-mono text-sm tabular-nums">
                    <a
                      href={GYM_PROFILE.primaryPhoneHref}
                      className="inline-flex items-center gap-2 text-[#e84e1b] hover:text-[#cf3f10] font-semibold"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{GYM_PROFILE.primaryPhoneDisplay} (Primary)</span>
                    </a>
                    <a
                      href={GYM_PROFILE.alternatePhoneHref}
                      className="text-[#475569] hover:text-[#0f172a] pl-5.5"
                    >
                      {GYM_PROFILE.alternatePhoneDisplay} (Directory)
                    </a>
                  </div>
                </div>
              </div>

              {/* Interactive Google Map */}
              <div className="pt-5 border-t border-[#dce3ec] space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#64748b]">
                  <span>Interactive Google Map</span>
                  <span className="font-mono">Tikrapara · PIN 492001</span>
                </div>

                <GymGoogleMap />

                <a
                  href={GYM_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#0f172a] bg-white hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#e84e1b]" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#64748b]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Trial Session / Callback Request Form */}
          <div
            id="trial-form"
            className="lg:col-span-6 h-full bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-8 flex flex-col justify-between"
          >
            {submittedBooking ? (
              <div className="space-y-6 my-auto">
                <div className="space-y-2">
                  <p className="text-xs font-mono font-semibold text-[#e84e1b]">
                    Trial Pass Details Prepared
                  </p>
                  <h3 className="font-display text-3xl font-bold text-[#0f172a]">
                    Thank you, {submittedBooking.fullName}.
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    Your preferred trial slot and program details are ready below. WhatsApp has been
                    opened with these details so the front desk receives your request — just hit
                    send. You can also call the P1 Fitness front desk directly to confirm.
                  </p>
                </div>

                <dl className="bg-white border border-[#dce3ec] rounded-md p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748b]">Phone Number</dt>
                    <dd className="font-mono text-[#0f172a] tabular-nums">
                      {submittedBooking.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748b]">Preferred Session</dt>
                    <dd className="text-[#0f172a] text-right">{submittedBooking.session}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748b]">Program Focus</dt>
                    <dd className="text-[#0f172a] text-right">{submittedBooking.program}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64748b]">Coaching Language</dt>
                    <dd className="text-[#0f172a]">{submittedBooking.language}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={GYM_PROFILE.primaryPhoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {GYM_PROFILE.primaryPhoneDisplay} Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedBooking(null)}
                    className="px-4 py-3 min-h-[46px] text-sm font-medium text-[#0f172a] bg-white hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    Edit Trial Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-mono font-semibold text-[#e84e1b]">
                    Trial Visit &amp; Package Inquiry
                  </p>
                  <h3 className="font-display text-3xl font-bold text-[#0f172a]">
                    Book a Trial Session at P1 Fitness
                  </h3>
                  <p className="text-sm text-[#475569]">
                    Choose your preferred morning or evening window and training goal. Starting
                    membership fees are listed around ₹1,500/month — confirm final packages at the
                    desk.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-medium text-[#1e293b]"
                    >
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="e.g. Rohan Verma"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] placeholder-[#94a3b8] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-medium text-[#1e293b]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      required
                      inputMode="numeric"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] placeholder-[#94a3b8] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="trial-program"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Program Interest
                  </label>
                  <select
                    id="trial-program"
                    value={program}
                    onChange={(event) => setProgram(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  >
                    {PROGRAMS.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="block text-xs font-medium text-[#1e293b]">
                      Preferred Session (Mon – Sat)
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {(
                        [
                          'Morning (6:00 AM – 11:00 AM)',
                          'Evening (5:00 PM – 10:30 PM)',
                        ] as const
                      ).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSession(slot)}
                          className={`px-3 py-2.5 min-h-[42px] text-xs font-medium text-left rounded-md border transition-colors duration-150 ${
                            session === slot
                              ? 'bg-[#fff1e9] border-[#e84e1b] text-[#0f172a] font-semibold'
                              : 'bg-white border-[#cbd5e1] text-[#475569] hover:border-[#94a3b8]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="trial-language"
                      className="block text-xs font-medium text-[#1e293b]"
                    >
                      Preferred Coaching Language
                    </label>
                    <select
                      id="trial-language"
                      value={language}
                      onChange={(event) =>
                        setLanguage(event.target.value as TrialBookingData['language'])
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                    >
                      <option value="Hindi & English">Hindi &amp; English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="English">English</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="w-full px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                  >
                    Prepare Free Trial Pass
                  </button>
                  <p className="text-xs text-[#64748b] text-center">
                    Sunday closed · Walk-ins welcome during morning and evening hours or call{' '}
                    <a
                      href={GYM_PROFILE.primaryPhoneHref}
                      className="font-mono font-semibold text-[#0f172a] hover:text-[#e84e1b]"
                    >
                      {GYM_PROFILE.primaryPhoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
