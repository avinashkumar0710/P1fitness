import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymData';

interface LiveStatusInfo {
  istTimeLabel: string;
  istDayLabel: string;
  statusLabel: string;
  nextChangeLabel: string;
  isOpenNow: boolean;
}

function getRaipurLiveStatus(): LiveStatusInfo {
  const now = new Date();
  const istFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '9');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  const formattedFull = istFormatter.format(now);
  const [dayPart, ...timeRest] = formattedFull.split(', ');
  const istDayLabel = dayPart ?? weekday;
  const istTimeLabel = timeRest.join(', ') || `${hour}:${String(minute).padStart(2, '0')} IST`;

  if (weekday === 'Sun') {
    return {
      istTimeLabel,
      istDayLabel,
      statusLabel: 'Closed (Sunday Weekly Off)',
      nextChangeLabel: 'Opens Monday at 6:00 AM IST',
      isOpenNow: false,
    };
  }

  // Morning: 6:00 AM (360) – 11:00 AM (660)
  // Evening: 5:00 PM (1020) – 10:30 PM (1350)
  if (totalMinutes >= 360 && totalMinutes < 660) {
    return {
      istTimeLabel,
      istDayLabel,
      statusLabel: 'Open Now — Morning Session',
      nextChangeLabel: 'Morning session closes at 11:00 AM IST',
      isOpenNow: true,
    };
  }

  if (totalMinutes >= 660 && totalMinutes < 1020) {
    return {
      istTimeLabel,
      istDayLabel,
      statusLabel: 'Midday Break',
      nextChangeLabel: 'Evening session opens at 5:00 PM IST',
      isOpenNow: false,
    };
  }

  if (totalMinutes >= 1020 && totalMinutes < 1350) {
    return {
      istTimeLabel,
      istDayLabel,
      statusLabel: 'Open Now — Evening Session',
      nextChangeLabel: 'Evening session closes at 10:30 PM IST',
      isOpenNow: true,
    };
  }

  if (totalMinutes < 360) {
    return {
      istTimeLabel,
      istDayLabel,
      statusLabel: 'Closed Before Morning Session',
      nextChangeLabel: 'Opens today at 6:00 AM IST',
      isOpenNow: false,
    };
  }

  const nextDayText = weekday === 'Sat' ? 'Monday at 6:00 AM IST' : 'tomorrow at 6:00 AM IST';
  return {
    istTimeLabel,
    istDayLabel,
    statusLabel: 'Closed After Evening Session',
    nextChangeLabel: `Reopens ${nextDayText}`,
    isOpenNow: false,
  };
}

const WEEKLY_SCHEDULE = [
  { day: 'Monday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Tuesday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Wednesday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Thursday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Friday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Saturday', morning: '6:00 AM – 11:00 AM', evening: '5:00 PM – 10:30 PM', open: true },
  { day: 'Sunday', morning: 'Closed', evening: 'Closed', open: false },
];

export function ScheduleSection() {
  const [selectedSession, setSelectedSession] = useState<'morning' | 'evening'>('morning');
  const [liveStatus, setLiveStatus] = useState<LiveStatusInfo>(getRaipurLiveStatus);

  // Recompute the Raipur IST clock and open/closed status while the page stays
  // open so the session state cannot go stale across an 11:00 AM / 5:00 PM /
  // 10:30 PM boundary (or a Sunday rollover). The interval covers normal
  // browsing; the visibilitychange tick corrects immediately on tab return,
  // since hidden tabs have their timers throttled.
  useEffect(() => {
    const tick = () => setLiveStatus(getRaipurLiveStatus());
    const intervalId = window.setInterval(tick, 30_000);
    document.addEventListener('visibilitychange', tick);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  return (
    <section id="timings" className="py-16 lg:py-24 bg-[#eef2f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Hours summary & live Raipur IST session readout */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="eyebrow">Operating Hours · Raipur (IST)</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] text-[#0f172a]">
                Two Daily Training Windows, Monday Through Saturday.
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                Whether you train before office hours or unwind after work, P1 Fitness operates
                dedicated morning and evening sessions six days a week and rests on Sunday.
              </p>
            </div>

            {/* Live IST session card */}
            <div className="bg-white border border-[#dce3ec] rounded-md p-6 space-y-4">
              <div className="flex items-center justify-between gap-4 text-xs text-[#64748b]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0f172a]">
                  <Clock className="w-3.5 h-3.5 text-[#e84e1b]" aria-hidden="true" />
                  <span>Raipur Local Time</span>
                </span>
                <span className="font-mono text-[#475569] tabular-nums">
                  {liveStatus.istDayLabel}, {liveStatus.istTimeLabel}
                </span>
              </div>

              <div className="space-y-1">
                <p
                  className={`text-lg font-semibold ${
                    liveStatus.isOpenNow ? 'text-[#e84e1b]' : 'text-[#0f172a]'
                  }`}
                >
                  {liveStatus.statusLabel}
                </p>
                <p className="text-sm text-[#475569]">{liveStatus.nextChangeLabel}</p>
              </div>
            </div>

            {/* Interactive session preview switcher */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#64748b]">Compare Daily Sessions</span>
                <div className="inline-flex p-1 bg-white border border-[#dce3ec] rounded-md">
                  <button
                    type="button"
                    onClick={() => setSelectedSession('morning')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      selectedSession === 'morning'
                        ? 'bg-[#e84e1b] text-white font-semibold'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    Morning
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSession('evening')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      selectedSession === 'evening'
                        ? 'bg-[#e84e1b] text-white font-semibold'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    Evening
                  </button>
                </div>
              </div>

              <div className="p-5 bg-white border border-[#dce3ec] rounded-md space-y-1.5">
                <p className="font-mono text-lg font-semibold text-[#0f172a] tabular-nums">
                  {selectedSession === 'morning'
                    ? GYM_PROFILE.operatingHours.morning
                    : GYM_PROFILE.operatingHours.evening}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {selectedSession === 'morning'
                    ? 'Five-hour morning block ideal for early strength work, cardio sessions, yoga, and pre-office personal training.'
                    : 'Five-and-a-half-hour evening block popular with working professionals, students, and group Zumba / aerobics batches.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Full 7-day tabular timetable */}
          <div className="lg:col-span-7 bg-white border border-[#dce3ec] rounded-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#dce3ec] flex items-center justify-between gap-4">
              <h3 className="text-base font-semibold text-[#0f172a]">Weekly Floor Timetable</h3>
              <span className="text-xs font-mono text-[#64748b]">IST (UTC+05:30)</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#dce3ec] text-xs text-[#64748b] bg-[#ffffff]">
                    <th scope="col" className="py-3.5 px-6 font-medium">
                      Day
                    </th>
                    <th scope="col" className="py-3.5 px-6 font-medium">
                      Morning Session
                    </th>
                    <th scope="col" className="py-3.5 px-6 font-medium">
                      Evening Session
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce3ec] text-sm">
                  {WEEKLY_SCHEDULE.map((row) => {
                    const isToday = row.day.toLowerCase() === liveStatus.istDayLabel.toLowerCase();
                    return (
                      <tr
                        key={row.day}
                        className={isToday ? 'bg-[#fff1e9]' : 'hover:bg-[#ffffff]'}
                      >
                        <td className="py-3.5 px-6 font-medium text-[#0f172a] whitespace-nowrap">
                          <span>{row.day}</span>
                          {isToday && (
                            <span className="ml-2 text-xs font-mono font-semibold text-[#e84e1b]">
                              (Today)
                            </span>
                          )}
                        </td>
                        <td
                          className={`py-3.5 px-6 font-mono tabular-nums whitespace-nowrap ${
                            row.open ? 'text-[#1e293b]' : 'text-[#64748b]'
                          }`}
                        >
                          {row.morning}
                        </td>
                        <td
                          className={`py-3.5 px-6 font-mono tabular-nums whitespace-nowrap ${
                            row.open ? 'text-[#1e293b]' : 'text-[#64748b]'
                          }`}
                        >
                          {row.evening}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-[#dce3ec] bg-[#ffffff] text-xs text-[#64748b]">
              Zumba, yoga, and aerobics batch timings run within operating windows — call{' '}
              <a
                href={GYM_PROFILE.primaryPhoneHref}
                className="font-mono font-semibold text-[#e84e1b] hover:underline"
              >
                {GYM_PROFILE.primaryPhoneDisplay}
              </a>{' '}
              for the current month&apos;s group class slots.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
