import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../types/navigation';

interface QuickBmiCalculatorSectionProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

type UnitMode = 'metric' | 'imperial';

function getBmiSummary(bmi: number) {
  if (bmi < 18.5) {
    return {
      category: 'Underweight',
      colorClass: 'text-[#1D4ED8]',
      advice: 'Focus on progressive strength training and a steady calorie surplus.',
      program: 'Weight Gain & Weight Management Programs',
    };
  }
  if (bmi < 25) {
    return {
      category: 'Healthy Weight',
      colorClass: 'text-[#15803D]',
      advice: 'Maintain balanced strength, cardio stamina, and consistent mobility.',
      program: 'General Gym, Strength & Cardio Training',
    };
  }
  if (bmi < 30) {
    return {
      category: 'Overweight',
      colorClass: 'text-[#B45309]',
      advice: 'Combine compound resistance training with cardio or Zumba batches.',
      program: 'Weight Gain & Weight Management Programs',
    };
  }
  return {
    category: 'Obese',
    colorClass: 'text-[#B91C1C]',
    advice: 'Start with guided low-impact conditioning and 1-on-1 coaching support.',
    program: 'Personal Training',
  };
}

export function QuickBmiCalculatorSection({
  onNavigate,
  onSelectProgramForTrial,
}: QuickBmiCalculatorSectionProps) {
  const [unit, setUnit] = useState<UnitMode>('metric');
  const [heightCm, setHeightCm] = useState('172');
  const [weightKg, setWeightKg] = useState('70');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('8');
  const [weightLb, setWeightLb] = useState('154');

  const handleUnitChange = (nextUnit: UnitMode) => {
    if (nextUnit === unit) return;
    if (nextUnit === 'imperial') {
      const cm = parseFloat(heightCm);
      if (Number.isFinite(cm) && cm > 0) {
        const inches = Math.round(cm / 2.54);
        setHeightFt(String(Math.floor(inches / 12)));
        setHeightIn(String(inches % 12));
      }
      const kg = parseFloat(weightKg);
      if (Number.isFinite(kg) && kg > 0) {
        setWeightLb(String(Math.round(kg * 2.20462)));
      }
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const cm = Math.round((ft * 12 + inch) * 2.54);
      if (cm > 0) setHeightCm(String(cm));
      const lb = parseFloat(weightLb);
      if (Number.isFinite(lb) && lb > 0) {
        setWeightKg(String(Math.round(lb / 2.20462)));
      }
    }
    setUnit(nextUnit);
  };

  const result = useMemo(() => {
    const cm =
      unit === 'metric'
        ? parseFloat(heightCm)
        : ((parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0)) * 2.54;
    const kg = unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) / 2.20462;

    if (
      !Number.isFinite(cm) ||
      cm < 100 ||
      cm > 250 ||
      !Number.isFinite(kg) ||
      kg < 25 ||
      kg > 250
    ) {
      return null;
    }

    const meters = cm / 100;
    const bmi = kg / (meters * meters);
    const meta = getBmiSummary(bmi);
    const minKg = 18.5 * meters * meters;
    const maxKg = 24.9 * meters * meters;
    const rangeLabel =
      unit === 'metric'
        ? `${minKg.toFixed(1)} – ${maxKg.toFixed(1)} kg`
        : `${Math.round(minKg * 2.20462)} – ${Math.round(maxKg * 2.20462)} lb`;
    const markerPct = ((Math.min(35, Math.max(15, bmi)) - 15) / 20) * 100;

    return { bmi, meta, rangeLabel, markerPct };
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLb]);

  return (
    <section
      id="bmi-calculator"
      aria-labelledby="home-bmi-heading"
      className="py-16 lg:py-20 bg-[#eef2f6] border-b border-[#dce3ec]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#dce3ec] rounded-md p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 5 columns: Intro & inputs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-[#e84e1b]">
                BMI Calculator · Instant Body Mass Index Check
              </p>
              <h2
                id="home-bmi-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#0f172a] leading-[1.08] [text-wrap:balance]"
              >
                Check Your BMI Before Choosing a Training Track.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Enter your height and weight to view your WHO Body Mass Index and healthy weight
                range immediately, or open the full calorie planner for daily kcal targets.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="BMI unit system"
                className="inline-flex p-1 bg-[#eef2f6] border border-[#dce3ec] rounded-md"
              >
                <button
                  type="button"
                  onClick={() => handleUnitChange('metric')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    unit === 'metric'
                      ? 'bg-[#e84e1b] text-white font-semibold'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  Metric (kg / cm)
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange('imperial')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    unit === 'imperial'
                      ? 'bg-[#e84e1b] text-white font-semibold'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  Imperial (lb / ft)
                </button>
              </div>
            </div>

            {unit === 'metric' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="home-bmi-height-cm"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="home-bmi-height-cm"
                    type="number"
                    min={100}
                    max={250}
                    value={heightCm}
                    onChange={(event) => setHeightCm(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-[#ffffff] border border-[#cbd5e1] rounded-md focus:outline-none focus:bg-white focus:border-[#e84e1b]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="home-bmi-weight-kg"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="home-bmi-weight-kg"
                    type="number"
                    min={25}
                    max={250}
                    value={weightKg}
                    onChange={(event) => setWeightKg(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-[#ffffff] border border-[#cbd5e1] rounded-md focus:outline-none focus:bg-white focus:border-[#e84e1b]"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="home-bmi-height-ft"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (ft)
                  </label>
                  <input
                    id="home-bmi-height-ft"
                    type="number"
                    min={3}
                    max={8}
                    value={heightFt}
                    onChange={(event) => setHeightFt(event.target.value)}
                    className="w-full px-3 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-[#ffffff] border border-[#cbd5e1] rounded-md focus:outline-none focus:bg-white focus:border-[#e84e1b]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="home-bmi-height-in"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (in)
                  </label>
                  <input
                    id="home-bmi-height-in"
                    type="number"
                    min={0}
                    max={11}
                    value={heightIn}
                    onChange={(event) => setHeightIn(event.target.value)}
                    className="w-full px-3 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-[#ffffff] border border-[#cbd5e1] rounded-md focus:outline-none focus:bg-white focus:border-[#e84e1b]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="home-bmi-weight-lb"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Weight (lb)
                  </label>
                  <input
                    id="home-bmi-weight-lb"
                    type="number"
                    min={55}
                    max={550}
                    value={weightLb}
                    onChange={(event) => setWeightLb(event.target.value)}
                    className="w-full px-3 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-[#ffffff] border border-[#cbd5e1] rounded-md focus:outline-none focus:bg-white focus:border-[#e84e1b]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right 6 columns: Instant BMI Output + Full Calculator CTA */}
          <div className="lg:col-span-6 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-7 space-y-5">
            {!result ? (
              <div className="py-8 text-center space-y-1.5">
                <p className="text-sm font-semibold text-[#0f172a]">
                  Enter valid height and weight
                </p>
                <p className="text-xs text-[#64748b]">
                  Height: 100–250 cm (3–8 ft) · Weight: 25–250 kg (55–550 lb)
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#64748b]">Your Calculated BMI</p>
                    <div className="flex items-baseline gap-3 mt-1">
                      <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#0f172a] tabular-nums">
                        {result.bmi.toFixed(1)}
                      </span>
                      <span className={`text-base font-semibold ${result.meta.colorClass}`}>
                        {result.meta.category}
                      </span>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-[#64748b]">Healthy Weight Range</p>
                    <p className="font-mono text-base font-semibold text-[#0f172a] tabular-nums mt-1">
                      {result.rangeLabel}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="relative h-3 rounded-full overflow-hidden grid grid-cols-4 bg-[#E5E7EB]">
                    <div className="bg-[#93C5FD]" />
                    <div className="bg-[#86EFAC]" />
                    <div className="bg-[#FCD34D]" />
                    <div className="bg-[#FCA5A5]" />
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-[#e84e1b]"
                      style={{ left: `calc(${result.markerPct}% - 2px)` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="grid grid-cols-4 text-[11px] font-mono text-[#64748b] tabular-nums">
                    <span>&lt;18.5</span>
                    <span>18.5–24.9</span>
                    <span>25–29.9</span>
                    <span className="text-right">30+</span>
                  </div>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {result.meta.advice}
                </p>

                <div className="pt-4 border-t border-[#dce3ec] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('calculator')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Open Full Calorie &amp; BMI Calculator</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProgramForTrial(result.meta.program)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] whitespace-nowrap"
                  >
                    <span>Book Matching Trial</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
