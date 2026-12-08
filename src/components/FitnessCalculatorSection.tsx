import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';

interface FitnessCalculatorSectionProps {
  onSelectProgramForTrial: (programTitle: string) => void;
}

type UnitSystem = 'metric' | 'imperial';
type BiologicalSex = 'male' | 'female';

interface ActivityOption {
  id: string;
  label: string;
  detail: string;
  multiplier: number;
}

const ACTIVITY_LEVELS: ActivityOption[] = [
  {
    id: 'sedentary',
    label: 'Sedentary',
    detail: 'Desk work, little or no structured exercise',
    multiplier: 1.2,
  },
  {
    id: 'light',
    label: 'Lightly Active',
    detail: '1–3 light gym or walking sessions per week',
    multiplier: 1.375,
  },
  {
    id: 'moderate',
    label: 'Moderately Active',
    detail: '3–5 gym workouts or group classes per week',
    multiplier: 1.55,
  },
  {
    id: 'very',
    label: 'Very Active',
    detail: '6–7 intense strength or cardio days per week',
    multiplier: 1.725,
  },
  {
    id: 'athlete',
    label: 'Extra Active',
    detail: 'Twice-daily training or physically demanding job',
    multiplier: 1.9,
  },
];

interface BmiClassification {
  label: 'Underweight' | 'Healthy Weight' | 'Overweight' | 'Obese';
  summary: string;
  recommendedProgram: string;
  accentTextClass: string;
}

function classifyBmi(bmi: number): BmiClassification {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      summary:
        'A moderate calorie surplus paired with progressive resistance training helps build lean strength steadily.',
      recommendedProgram: PROGRAMS[2].title,
      accentTextClass: 'text-[#1D4ED8]',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Healthy Weight',
      summary:
        'You are within the standard healthy BMI range. Focus on strength progression, stamina, and consistent mobility.',
      recommendedProgram: PROGRAMS[0].title,
      accentTextClass: 'text-[#15803D]',
    };
  }
  if (bmi < 30) {
    return {
      label: 'Overweight',
      summary:
        'A sustainable daily deficit combined with strength training and cardio or Zumba supports steady fat loss while keeping muscle.',
      recommendedProgram: PROGRAMS[2].title,
      accentTextClass: 'text-[#B45309]',
    };
  }
  return {
    label: 'Obese',
    summary:
      'Guided low-impact conditioning, structured coaching, and a gradual calorie reduction offer the safest long-term progress.',
    recommendedProgram: PROGRAMS[1].title,
    accentTextClass: 'text-[#B91C1C]',
  };
}

export function FitnessCalculatorSection({
  onSelectProgramForTrial,
}: FitnessCalculatorSectionProps) {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<BiologicalSex>('male');
  const [age, setAge] = useState('26');
  const [heightCm, setHeightCm] = useState('172');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('8');
  const [weightKg, setWeightKg] = useState('70');
  const [weightLb, setWeightLb] = useState('154');
  const [activityId, setActivityId] = useState('moderate');

  const handleUnitSwitch = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;

    if (nextUnit === 'imperial') {
      const parsedCm = parseFloat(heightCm);
      if (Number.isFinite(parsedCm) && parsedCm > 0) {
        const totalInches = Math.round(parsedCm / 2.54);
        setHeightFt(String(Math.floor(totalInches / 12)));
        setHeightIn(String(totalInches % 12));
      }
      const parsedKg = parseFloat(weightKg);
      if (Number.isFinite(parsedKg) && parsedKg > 0) {
        setWeightLb(String(Math.round(parsedKg * 2.20462)));
      }
    } else {
      const parsedFt = parseFloat(heightFt) || 0;
      const parsedIn = parseFloat(heightIn) || 0;
      const totalCm = Math.round((parsedFt * 12 + parsedIn) * 2.54);
      if (totalCm > 0) {
        setHeightCm(String(totalCm));
      }
      const parsedLb = parseFloat(weightLb);
      if (Number.isFinite(parsedLb) && parsedLb > 0) {
        setWeightKg(String(Math.round(parsedLb / 2.20462)));
      }
    }

    setUnit(nextUnit);
  };

  const handleReset = () => {
    setUnit('metric');
    setSex('male');
    setAge('26');
    setHeightCm('172');
    setHeightFt('5');
    setHeightIn('8');
    setWeightKg('70');
    setWeightLb('154');
    setActivityId('moderate');
  };

  const results = useMemo(() => {
    const parsedAge = parseFloat(age);
    const computedHeightCm =
      unit === 'metric'
        ? parseFloat(heightCm)
        : ((parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0)) * 2.54;
    const computedWeightKg =
      unit === 'metric' ? parseFloat(weightKg) : parseFloat(weightLb) / 2.20462;

    const isValid =
      Number.isFinite(parsedAge) &&
      parsedAge >= 14 &&
      parsedAge <= 95 &&
      Number.isFinite(computedHeightCm) &&
      computedHeightCm >= 100 &&
      computedHeightCm <= 250 &&
      Number.isFinite(computedWeightKg) &&
      computedWeightKg >= 25 &&
      computedWeightKg <= 250;

    if (!isValid) {
      return null;
    }

    const heightMeters = computedHeightCm / 100;
    const bmi = computedWeightKg / (heightMeters * heightMeters);
    const classification = classifyBmi(bmi);

    // Mifflin-St Jeor Equation
    const bmrBase =
      10 * computedWeightKg + 6.25 * computedHeightCm - 5 * parsedAge;
    const bmr = Math.round(sex === 'male' ? bmrBase + 5 : bmrBase - 161);

    const activity =
      ACTIVITY_LEVELS.find((item) => item.id === activityId) ?? ACTIVITY_LEVELS[2];
    const maintenanceCalories = Math.round(bmr * activity.multiplier);

    const safeFloor = sex === 'male' ? 1500 : 1200;
    const fatLossCalories = Math.max(safeFloor, maintenanceCalories - 500);
    const mildLossCalories = Math.max(safeFloor, maintenanceCalories - 300);
    const leanGainCalories = maintenanceCalories + 350;

    const minHealthyKg = 18.5 * heightMeters * heightMeters;
    const maxHealthyKg = 24.9 * heightMeters * heightMeters;
    const healthyWeightRange =
      unit === 'metric'
        ? `${minHealthyKg.toFixed(1)} – ${maxHealthyKg.toFixed(1)} kg`
        : `${Math.round(minHealthyKg * 2.20462)} – ${Math.round(maxHealthyKg * 2.20462)} lb`;

    // Position marker along 15 to 35 BMI scale
    const clampedBmi = Math.min(35, Math.max(15, bmi));
    const markerPercent = ((clampedBmi - 15) / 20) * 100;

    return {
      bmi,
      classification,
      bmr,
      maintenanceCalories,
      mildLossCalories,
      fatLossCalories,
      leanGainCalories,
      healthyWeightRange,
      markerPercent,
      activityLabel: activity.label,
    };
  }, [unit, sex, age, heightCm, heightFt, heightIn, weightKg, weightLb, activityId]);

  return (
    <section id="fitness-calculator" className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section header & unit system toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Fitness Calculator · BMI &amp; Daily Caloric Intake Estimator</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a]">
              Calculate Your BMI and Daily Calorie Targets.
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
              Enter your measurements and weekly workout frequency to estimate your Body Mass
              Index (WHO scale) and daily energy needs using the Mifflin-St Jeor formula.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <div
              role="group"
              aria-label="Measurement unit system"
              className="inline-flex p-1 bg-[#eef2f6] border border-[#dce3ec] rounded-md"
            >
              <button
                type="button"
                onClick={() => handleUnitSwitch('metric')}
                className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  unit === 'metric'
                    ? 'bg-[#e84e1b] text-white font-semibold'
                    : 'text-[#475569] hover:text-[#0f172a]'
                }`}
              >
                Metric (kg / cm)
              </button>
              <button
                type="button"
                onClick={() => handleUnitSwitch('imperial')}
                className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  unit === 'imperial'
                    ? 'bg-[#e84e1b] text-white font-semibold'
                    : 'text-[#475569] hover:text-[#0f172a]'
                }`}
              >
                Imperial (lb / ft)
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0f172a] bg-[#eef2f6] hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Two-column calculator grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Input controls */}
          <div className="lg:col-span-5 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-7 space-y-6">
            <h2 className="text-base font-semibold text-[#0f172a]">Your Measurements</h2>

            {/* Sex & Age */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#1e293b]">Gender</span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-white border border-[#cbd5e1] rounded-md">
                  {(['male', 'female'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSex(option)}
                      className={`py-2 min-h-[36px] text-xs font-medium rounded transition-colors duration-150 capitalize ${
                        sex === option
                          ? 'bg-[#e84e1b] text-white font-semibold'
                          : 'text-[#475569] hover:text-[#0f172a]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="calc-age"
                  className="block text-xs font-medium text-[#1e293b]"
                >
                  Age (years)
                </label>
                <input
                  id="calc-age"
                  type="number"
                  min={14}
                  max={95}
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                />
              </div>
            </div>

            {/* Height & Weight */}
            {unit === 'metric' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="calc-height-cm"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="calc-height-cm"
                    type="number"
                    min={100}
                    max={250}
                    value={heightCm}
                    onChange={(event) => setHeightCm(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="calc-weight-kg"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="calc-weight-kg"
                    type="number"
                    min={25}
                    max={250}
                    value={weightKg}
                    onChange={(event) => setWeightKg(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="calc-height-ft"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (ft)
                  </label>
                  <input
                    id="calc-height-ft"
                    type="number"
                    min={3}
                    max={8}
                    value={heightFt}
                    onChange={(event) => setHeightFt(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="calc-height-in"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Height (in)
                  </label>
                  <input
                    id="calc-height-in"
                    type="number"
                    min={0}
                    max={11}
                    value={heightIn}
                    onChange={(event) => setHeightIn(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="calc-weight-lb"
                    className="block text-xs font-medium text-[#1e293b]"
                  >
                    Weight (lb)
                  </label>
                  <input
                    id="calc-weight-lb"
                    type="number"
                    min={55}
                    max={550}
                    value={weightLb}
                    onChange={(event) => setWeightLb(event.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                  />
                </div>
              </div>
            )}

            {/* Activity Level selector */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#1e293b]">
                Weekly Activity Level
              </span>
              <div className="space-y-2">
                {ACTIVITY_LEVELS.map((level) => {
                  const selected = activityId === level.id;
                  return (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setActivityId(level.id)}
                      className={`w-full px-3.5 py-2.5 text-left rounded-md border transition-colors duration-150 ${
                        selected
                          ? 'bg-[#fff1e9] border-[#e84e1b]'
                          : 'bg-white border-[#dce3ec] hover:border-[#94a3b8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            selected ? 'text-[#0f172a]' : 'text-[#1e293b]'
                          }`}
                        >
                          {level.label}
                        </span>
                        <span className="font-mono text-xs text-[#64748b] tabular-nums">
                          ×{level.multiplier}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748b] mt-0.5">{level.detail}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Calculated BMI & Daily Caloric Breakdown */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {!results ? (
              <div className="flex-1 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-8 flex flex-col items-center justify-center text-center gap-2">
                <p className="text-base font-semibold text-[#0f172a]">
                  Enter valid measurements to see your results
                </p>
                <p className="text-sm text-[#64748b] max-w-md">
                  Age should be between 14 and 95 years, height between 100 and 250 cm (or 3–8 ft),
                  and weight between 25 and 250 kg (or 55–550 lb).
                </p>
              </div>
            ) : (
              <>
                {/* BMI Result Card */}
                <div className="bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#64748b]">Body Mass Index (BMI)</p>
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#0f172a] tabular-nums">
                          {results.bmi.toFixed(1)}
                        </span>
                        <span
                          className={`text-base font-semibold ${results.classification.accentTextClass}`}
                        >
                          {results.classification.label}
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs text-[#64748b]">Healthy Weight Range</p>
                      <p className="font-mono text-base font-semibold text-[#0f172a] tabular-nums mt-0.5">
                        {results.healthyWeightRange}
                      </p>
                    </div>
                  </div>

                  {/* Clean segmented BMI range scale */}
                  <div className="space-y-2">
                    <div className="relative h-3 rounded-full overflow-hidden grid grid-cols-4 bg-[#E5E7EB]">
                      <div className="bg-[#93C5FD]" title="Underweight (< 18.5)" />
                      <div className="bg-[#86EFAC]" title="Healthy Weight (18.5 – 24.9)" />
                      <div className="bg-[#FCD34D]" title="Overweight (25.0 – 29.9)" />
                      <div className="bg-[#FCA5A5]" title="Obese (30.0+)" />
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-[#e84e1b]"
                        style={{ left: `calc(${results.markerPercent}% - 2px)` }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="grid grid-cols-4 text-[11px] font-mono text-[#64748b] tabular-nums">
                      <span>&lt;18.5 Under</span>
                      <span>18.5–24.9 Healthy</span>
                      <span>25–29.9 Over</span>
                      <span className="text-right">30+ Obese</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {results.classification.summary}
                  </p>
                </div>

                {/* Daily Caloric Intake Estimates Card */}
                <div className="bg-white border border-[#dce3ec] rounded-md overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#dce3ec] bg-[#ffffff] flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-base font-semibold text-[#0f172a]">
                      Estimated Daily Caloric Intake
                    </h2>
                    <span className="text-xs font-mono text-[#64748b] tabular-nums">
                      BMR: {results.bmr.toLocaleString()} kcal · {results.activityLabel}
                    </span>
                  </div>

                  <div className="divide-y divide-[#dce3ec]">
                    <div className="px-6 py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#0f172a]">
                          Steady Fat Loss (~0.5 kg/week)
                        </p>
                        <p className="text-xs text-[#64748b]">
                          Approx. 500 kcal/day below maintenance (with minimum safety floor)
                        </p>
                      </div>
                      <p className="font-mono text-lg font-semibold text-[#0f172a] tabular-nums whitespace-nowrap">
                        {results.fatLossCalories.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#64748b]">kcal/day</span>
                      </p>
                    </div>

                    <div className="px-6 py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#0f172a]">
                          Gradual Weight Loss (~0.25 kg/week)
                        </p>
                        <p className="text-xs text-[#64748b]">
                          Approx. 300 kcal/day deficit for easier adherence
                        </p>
                      </div>
                      <p className="font-mono text-lg font-semibold text-[#0f172a] tabular-nums whitespace-nowrap">
                        {results.mildLossCalories.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#64748b]">kcal/day</span>
                      </p>
                    </div>

                    <div className="px-6 py-4 flex items-center justify-between gap-4 bg-[#fff1e9]">
                      <div>
                        <p className="text-sm font-semibold text-[#0f172a]">
                          Maintain Current Weight (TDEE)
                        </p>
                        <p className="text-xs text-[#475569]">
                          Estimated daily energy burn based on your activity level
                        </p>
                      </div>
                      <p className="font-mono text-lg font-semibold text-[#e84e1b] tabular-nums whitespace-nowrap">
                        {results.maintenanceCalories.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#64748b]">kcal/day</span>
                      </p>
                    </div>

                    <div className="px-6 py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#0f172a]">
                          Lean Muscle / Weight Gain
                        </p>
                        <p className="text-xs text-[#64748b]">
                          Approx. +350 kcal/day surplus paired with strength training
                        </p>
                      </div>
                      <p className="font-mono text-lg font-semibold text-[#0f172a] tabular-nums whitespace-nowrap">
                        {results.leanGainCalories.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#64748b]">kcal/day</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Suggested P1 Fitness Track CTA */}
                <div className="bg-[#eef2f6] border border-[#dce3ec] rounded-md p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#64748b]">Suggested P1 Fitness Training Track</p>
                    <p className="text-sm sm:text-base font-semibold text-[#0f172a]">
                      {results.classification.recommendedProgram}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectProgramForTrial(results.classification.recommendedProgram)
                    }
                    className="cta-pulse inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Book Free Trial</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs text-[#64748b] leading-relaxed">
                  Note: BMI and calorie estimates are general wellness guidelines (WHO BMI scale &amp;
                  Mifflin-St Jeor equation) and do not replace individualized medical or dietary
                  advice.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
