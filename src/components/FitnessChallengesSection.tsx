import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Plus,
  RotateCcw,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import {
  MONTHLY_CHALLENGES,
  type ChallengeCategory,
  type MonthlyChallenge,
} from '../data/gymData';

interface FitnessChallengesSectionProps {
  onSelectProgramForTrial: (programTitle: string) => void;
}

interface ChallengeLogItem {
  id: string;
  amount: number;
  note: string;
  timestamp: string;
}

interface ChallengeMembershipState {
  joined: boolean;
  progress: number;
  logs: ChallengeLogItem[];
}

interface PersistedChallengesState {
  memberName: string;
  neighborhood: string;
  batchSlot: 'Morning Batch' | 'Evening Batch';
  selectedChallengeId: string;
  byChallenge: Record<string, ChallengeMembershipState>;
}

const STORAGE_KEY = 'p1_fitness_monthly_challenges_v1';

const CATEGORY_FILTERS: ('All Challenges' | ChallengeCategory)[] = [
  'All Challenges',
  'Attendance',
  'Cardio',
  'Group Studio',
  'Strength',
];

function createDefaultState(): PersistedChallengesState {
  return {
    memberName: 'You (Guest Member)',
    neighborhood: 'New Rajendra Nagar',
    batchSlot: 'Morning Batch',
    selectedChallengeId: MONTHLY_CHALLENGES[0].id,
    byChallenge: {
      [MONTHLY_CHALLENGES[0].id]: {
        joined: true,
        progress: 6,
        logs: [
          {
            id: 'init-log-1',
            amount: 3,
            note: 'Strength & incline treadmill sessions logged this week',
            timestamp: 'Recent check-in',
          },
          {
            id: 'init-log-2',
            amount: 3,
            note: 'Opening week morning floor consistency streak',
            timestamp: 'Week 1 check-in',
          },
        ],
      },
    },
  };
}

function loadInitialState(): PersistedChallengesState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedChallengesState>;
    if (!parsed || typeof parsed !== 'object') return createDefaultState();

    const validChallenge = MONTHLY_CHALLENGES.some(
      (c) => c.id === parsed.selectedChallengeId
    );

    return {
      memberName:
        typeof parsed.memberName === 'string' && parsed.memberName.trim()
          ? parsed.memberName.slice(0, 48)
          : 'You (Guest Member)',
      neighborhood:
        typeof parsed.neighborhood === 'string' && parsed.neighborhood.trim()
          ? parsed.neighborhood.slice(0, 40)
          : 'New Rajendra Nagar',
      batchSlot:
        parsed.batchSlot === 'Evening Batch' ? 'Evening Batch' : 'Morning Batch',
      selectedChallengeId: validChallenge
        ? (parsed.selectedChallengeId as string)
        : MONTHLY_CHALLENGES[0].id,
      byChallenge:
        parsed.byChallenge && typeof parsed.byChallenge === 'object'
          ? parsed.byChallenge
          : {},
    };
  } catch {
    return createDefaultState();
  }
}

export function FitnessChallengesSection({
  onSelectProgramForTrial,
}: FitnessChallengesSectionProps) {
  const [state, setState] = useState<PersistedChallengesState>(loadInitialState);
  const [categoryFilter, setCategoryFilter] = useState<'All Challenges' | ChallengeCategory>(
    'All Challenges'
  );
  const [customAmount, setCustomAmount] = useState('1');
  const [workoutNote, setWorkoutNote] = useState('');
  const [leaderboardBatchFilter, setLeaderboardBatchFilter] = useState<
    'All Batches' | 'Morning Batch' | 'Evening Batch'
  >('All Batches');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  const visibleChallenges = useMemo(() => {
    if (categoryFilter === 'All Challenges') return MONTHLY_CHALLENGES;
    return MONTHLY_CHALLENGES.filter((item) => item.category === categoryFilter);
  }, [categoryFilter]);

  const activeChallenge: MonthlyChallenge = useMemo(() => {
    return (
      MONTHLY_CHALLENGES.find((item) => item.id === state.selectedChallengeId) ??
      MONTHLY_CHALLENGES[0]
    );
  }, [state.selectedChallengeId]);

  const activeRecord: ChallengeMembershipState = state.byChallenge[activeChallenge.id] ?? {
    joined: false,
    progress: 0,
    logs: [],
  };

  const joinedCount = Object.values(state.byChallenge).filter((entry) => entry.joined).length;

  const progressPercentage = Math.min(
    100,
    Math.round((activeRecord.progress / activeChallenge.target) * 100)
  );
  const remainingTarget = Math.max(0, activeChallenge.target - activeRecord.progress);
  const isCompleted = activeRecord.progress >= activeChallenge.target;

  // Build dynamic sorted leaderboard combining neighborhood members + active user when joined
  const rankedLeaderboard = useMemo(() => {
    const entries = activeChallenge.leaderboardSeeds.map((seed) => ({
      ...seed,
      isCurrentUser: false,
    }));

    if (activeRecord.joined) {
      entries.push({
        id: 'current-user-entry',
        memberName: state.memberName.trim() || 'You (Guest Member)',
        neighborhood: state.neighborhood.trim() || 'Raipur',
        batchSlot: state.batchSlot,
        progress: activeRecord.progress,
        streakDays: Math.max(1, activeRecord.logs.length),
        lastUpdated:
          activeRecord.logs[0]?.timestamp ?? 'Joined this month',
        isCurrentUser: true,
      });
    }

    const filtered =
      leaderboardBatchFilter === 'All Batches'
        ? entries
        : entries.filter((entry) => entry.batchSlot === leaderboardBatchFilter);

    return filtered
      .sort((a, b) => {
        if (b.progress !== a.progress) return b.progress - a.progress;
        if (a.isCurrentUser !== b.isCurrentUser) return a.isCurrentUser ? -1 : 1;
        return b.streakDays - a.streakDays;
      })
      .map((entry, idx) => ({
        ...entry,
        rank: idx + 1,
        pct: Math.min(100, Math.round((entry.progress / activeChallenge.target) * 100)),
      }));
  }, [
    activeChallenge,
    activeRecord.joined,
    activeRecord.progress,
    activeRecord.logs,
    state.memberName,
    state.neighborhood,
    state.batchSlot,
    leaderboardBatchFilter,
  ]);

  const currentUserRankEntry = rankedLeaderboard.find((item) => item.isCurrentUser);
  const entryAboveUser =
    currentUserRankEntry && currentUserRankEntry.rank > 1
      ? rankedLeaderboard[currentUserRankEntry.rank - 2]
      : null;

  const handleSelectChallenge = (challengeId: string) => {
    const challenge = MONTHLY_CHALLENGES.find((c) => c.id === challengeId);
    setState((prev) => ({ ...prev, selectedChallengeId: challengeId }));
    if (challenge) {
      setCustomAmount(String(challenge.quickSteps[0]));
    }
  };

  const handleJoinToggle = (challengeId: string) => {
    setState((prev) => {
      const existing = prev.byChallenge[challengeId] ?? {
        joined: false,
        progress: 0,
        logs: [],
      };
      return {
        ...prev,
        selectedChallengeId: challengeId,
        byChallenge: {
          ...prev.byChallenge,
          [challengeId]: {
            ...existing,
            joined: !existing.joined,
          },
        },
      };
    });
  };

  const handleLogProgress = (amountToAdd: number, customNote?: string) => {
    if (!Number.isFinite(amountToAdd) || amountToAdd <= 0) return;

    const cleanNote =
      (customNote ?? workoutNote).trim() ||
      `Logged ${amountToAdd} ${
        amountToAdd === 1 ? activeChallenge.unitSingular : activeChallenge.unitLabel.toLowerCase()
      } (${state.batchSlot})`;

    const timeLabel = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
    }).format(new Date());

    setState((prev) => {
      const current = prev.byChallenge[activeChallenge.id] ?? {
        joined: true,
        progress: 0,
        logs: [],
      };
      const nextProgress = Math.min(
        activeChallenge.target * 2,
        Math.round((current.progress + amountToAdd) * 10) / 10
      );
      const newLog: ChallengeLogItem = {
        id: `log-${Date.now()}`,
        amount: amountToAdd,
        note: cleanNote,
        timestamp: timeLabel,
      };
      return {
        ...prev,
        byChallenge: {
          ...prev.byChallenge,
          [activeChallenge.id]: {
            joined: true,
            progress: nextProgress,
            logs: [newLog, ...current.logs].slice(0, 12),
          },
        },
      };
    });

    if (!customNote) {
      setWorkoutNote('');
    }
  };

  const handleRemoveLog = (logId: string) => {
    setState((prev) => {
      const current = prev.byChallenge[activeChallenge.id];
      if (!current) return prev;
      const targetLog = current.logs.find((l) => l.id === logId);
      if (!targetLog) return prev;

      return {
        ...prev,
        byChallenge: {
          ...prev.byChallenge,
          [activeChallenge.id]: {
            ...current,
            progress: Math.max(0, Math.round((current.progress - targetLog.amount) * 10) / 10),
            logs: current.logs.filter((l) => l.id !== logId),
          },
        },
      };
    });
  };

  const handleResetActiveChallenge = () => {
    setState((prev) => ({
      ...prev,
      byChallenge: {
        ...prev.byChallenge,
        [activeChallenge.id]: {
          joined: true,
          progress: 0,
          logs: [],
        },
      },
    }));
  };

  return (
    <section className="py-14 lg:py-20 bg-[#f1f3f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header + Community Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm text-[#475569]">
              Monthly Community Challenges · {activeChallenge.monthLabel} · Raipur
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.06] tracking-tight text-[#0f172a] [text-wrap:balance]">
              Join Monthly Gym Challenges &amp; Climb the Community Leaderboard.
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
              Pick a December training milestone, log your morning or evening workouts as you
              complete them, and track where you stand alongside fellow P1 Fitness members.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 bg-[#eef2f6] border border-[#dce3ec] rounded-md px-5 py-4 shrink-0">
            <div>
              <dt className="text-xs text-[#64748b]">Active Challenges</dt>
              <dd className="font-mono text-xl font-semibold text-[#0f172a] tabular-nums mt-0.5">
                {MONTHLY_CHALLENGES.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748b]">Challenges Joined</dt>
              <dd className="font-mono text-xl font-semibold text-[#e84e1b] tabular-nums mt-0.5">
                {joinedCount} / {MONTHLY_CHALLENGES.length}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-[#64748b]">Active Window</dt>
              <dd className="font-mono text-sm font-semibold text-[#0f172a] tabular-nums mt-1">
                Mon–Sat Batches
              </dd>
            </div>
          </dl>
        </div>

        {/* Step 1: Member Profile Strip (Saved Locally in Browser) */}
        <div className="bg-[#eef2f6] border border-[#dce3ec] rounded-md p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1 max-w-md">
              <h2 className="text-base font-semibold text-[#0f172a]">
                Your Challenge Profile
              </h2>
              <p className="text-xs text-[#64748b] leading-relaxed">
                Set how your name and batch appear on your local challenge tracker and
                leaderboard ranking. Progress stays saved in your browser.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 lg:max-w-2xl">
              <div className="space-y-1">
                <label
                  htmlFor="challenge-member-name"
                  className="block text-xs font-medium text-[#1e293b]"
                >
                  Display Name
                </label>
                <input
                  id="challenge-member-name"
                  type="text"
                  maxLength={48}
                  value={state.memberName}
                  onChange={(event) =>
                    setState((prev) => ({ ...prev, memberName: event.target.value }))
                  }
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 min-h-[42px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="challenge-neighborhood"
                  className="block text-xs font-medium text-[#1e293b]"
                >
                  Neighborhood
                </label>
                <input
                  id="challenge-neighborhood"
                  type="text"
                  maxLength={40}
                  value={state.neighborhood}
                  onChange={(event) =>
                    setState((prev) => ({ ...prev, neighborhood: event.target.value }))
                  }
                  placeholder="Amlihdih / Rajendra Nagar"
                  className="w-full px-3 py-2 min-h-[42px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                />
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-medium text-[#1e293b]">
                  Home Batch
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[#cbd5e1] rounded-md min-h-[42px]">
                  {(['Morning Batch', 'Evening Batch'] as const).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({ ...prev, batchSlot: slot }))
                      }
                      className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                        state.batchSlot === slot
                          ? 'bg-[#e84e1b] text-white font-semibold'
                          : 'text-[#475569] hover:text-[#0f172a]'
                      }`}
                    >
                      {slot === 'Morning Batch' ? 'Morning' : 'Evening'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Selectable Monthly Challenge Cards */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f172a]">
              December 2026 Monthly Challenges
            </h2>

            <div
              role="tablist"
              aria-label="Filter challenges by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CATEGORY_FILTERS.map((category) => {
                const isActive = categoryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategoryFilter(category)}
                    className={`px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleChallenges.map((challenge) => {
              const record = state.byChallenge[challenge.id] ?? {
                joined: false,
                progress: 0,
                logs: [],
              };
              const isSelected = activeChallenge.id === challenge.id;
              const pct = Math.min(100, Math.round((record.progress / challenge.target) * 100));

              return (
                <article
                  key={challenge.id}
                  className={`rounded-md border p-6 flex flex-col justify-between gap-5 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#fff1e9] border-[#e84e1b]'
                      : 'bg-[#ffffff] border-[#dce3ec] hover:border-[#e84e1b]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-mono text-[#64748b] tabular-nums">
                        {challenge.index}. {challenge.category} · {challenge.participantsCount + (record.joined ? 1 : 0)} members
                      </p>
                      <span className="text-xs font-mono font-semibold text-[#0f172a] tabular-nums">
                        Goal: {challenge.target} {challenge.unitLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#0f172a] leading-snug">
                      {challenge.title}
                    </h3>

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {challenge.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-[#dce3ec]">
                    {record.joined && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className="font-semibold text-[#0f172a]">
                            Your Progress: {record.progress} / {challenge.target}{' '}
                            {challenge.unitLabel}
                          </span>
                          <span className="font-semibold text-[#e84e1b]">{pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                          <div
                            className="h-full bg-[#e84e1b] transition-transform duration-200 origin-left"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleJoinToggle(challenge.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap ${
                          record.joined
                            ? 'bg-white border border-[#cbd5e1] text-[#0f172a] hover:bg-[#eef2f6]'
                            : 'bg-[#e84e1b] text-white hover:bg-[#cf3f10]'
                        }`}
                      >
                        {record.joined ? (
                          <>
                            <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                            <span>Joined (Leave)</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>Join Challenge</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectChallenge(challenge.id)}
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'text-[#e84e1b]'
                            : 'text-[#0f172a] hover:text-[#e84e1b]'
                        }`}
                      >
                        <span>
                          {isSelected ? 'Viewing Tracker & Leaderboard' : 'Open Tracker & Leaderboard'}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Step 3: Active Challenge Progress Tracker & Live Leaderboard Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-[#dce3ec]">
          {/* Left 5 Columns: Personal Progress Tracker */}
          <div className="lg:col-span-5 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-7 space-y-6">
            <div className="space-y-2 pb-5 border-b border-[#dce3ec]">
              <p className="text-xs font-mono font-semibold text-[#e84e1b] tabular-nums">
                Progress Tracker · {activeChallenge.category}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f172a] leading-tight">
                {activeChallenge.title}
              </h2>
              <p className="text-xs text-[#64748b]">
                Target: {activeChallenge.target} {activeChallenge.unitLabel} ·{' '}
                {activeChallenge.monthLabel}
              </p>
            </div>

            {!activeRecord.joined ? (
              <div className="py-6 space-y-4">
                <p className="text-sm text-[#475569] leading-relaxed">
                  Join this monthly challenge to unlock workout logging, streak tracking, and your
                  live ranking on the {activeChallenge.title} leaderboard.
                </p>
                <ul className="space-y-2 text-xs text-[#475569]">
                  {activeChallenge.rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-[#e84e1b] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleJoinToggle(activeChallenge.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Join This Challenge Now</span>
                </button>
              </div>
            ) : (
              <>
                {/* Tabular Progress Readout */}
                <div className="space-y-3">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#64748b]">Completed So Far</p>
                      <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#0f172a] tabular-nums mt-0.5">
                        {activeRecord.progress}{' '}
                        <span className="text-base font-normal text-[#64748b]">
                          / {activeChallenge.target} {activeChallenge.unitLabel}
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#64748b]">Progress</p>
                      <p className="font-mono text-2xl font-semibold text-[#e84e1b] tabular-nums">
                        {progressPercentage}%
                      </p>
                    </div>
                  </div>

                  <div className="h-3 rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div
                      className={`h-full transition-transform duration-200 ${
                        isCompleted ? 'bg-[#15803D]' : 'bg-[#e84e1b]'
                      }`}
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] font-mono tabular-nums">
                    <span>
                      {isCompleted
                        ? 'Monthly target completed'
                        : `${remainingTarget} ${activeChallenge.unitLabel.toLowerCase()} remaining`}
                    </span>
                    {currentUserRankEntry && (
                      <span className="font-semibold text-[#0f172a]">
                        Rank #{currentUserRankEntry.rank} of {rankedLeaderboard.length}
                      </span>
                    )}
                  </div>
                </div>

                {isCompleted && (
                  <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-md flex items-start gap-3">
                    <Award
                      className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#14532D]">
                        Milestone Reached: {activeChallenge.target} {activeChallenge.unitLabel}
                      </p>
                      <p className="text-xs text-[#166534] leading-relaxed">
                        Great consistency. Show your tracker at the 2nd Floor desk or keep adding
                        bonus workouts to defend your leaderboard rank.
                      </p>
                    </div>
                  </div>
                )}

                {/* Quick Log Buttons */}
                <div className="space-y-3 pt-4 border-t border-[#dce3ec]">
                  <p className="text-xs font-semibold text-[#0f172a]">
                    Quick Log Today&apos;s Workout
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {activeChallenge.quickSteps.map((step) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => handleLogProgress(step)}
                        className="px-3 py-2.5 min-h-[42px] text-xs sm:text-sm font-mono font-semibold text-[#0f172a] bg-white hover:bg-[#fff1e9] border border-[#cbd5e1] hover:border-[#e84e1b] rounded-md transition-colors tabular-nums whitespace-nowrap"
                      >
                        +{step} {step === 1 ? activeChallenge.unitSingular : activeChallenge.unitLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Entry Form */}
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    const parsed = parseFloat(customAmount);
                    if (Number.isFinite(parsed) && parsed > 0) {
                      handleLogProgress(parsed);
                    }
                  }}
                  className="space-y-3 pt-4 border-t border-[#dce3ec]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="challenge-custom-amount"
                        className="block text-xs font-medium text-[#1e293b]"
                      >
                        Custom ({activeChallenge.unitLabel})
                      </label>
                      <input
                        id="challenge-custom-amount"
                        type="number"
                        min={1}
                        max={activeChallenge.target}
                        step="1"
                        value={customAmount}
                        onChange={(event) => setCustomAmount(event.target.value)}
                        className="w-full px-3 py-2 min-h-[42px] text-sm font-mono tabular-nums text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label
                        htmlFor="challenge-workout-note"
                        className="block text-xs font-medium text-[#1e293b]"
                      >
                        Workout Note (optional)
                      </label>
                      <input
                        id="challenge-workout-note"
                        type="text"
                        maxLength={80}
                        value={workoutNote}
                        onChange={(event) => setWorkoutNote(event.target.value)}
                        placeholder="e.g., Morning squats + 20 min treadmill"
                        className="w-full px-3 py-2 min-h-[42px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Tracker</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetActiveChallenge}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b] hover:text-[#0f172a] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset Progress</span>
                    </button>
                  </div>
                </form>

                {/* Recent Check-in History */}
                <div className="space-y-3 pt-4 border-t border-[#dce3ec]">
                  <p className="text-xs font-semibold text-[#0f172a]">
                    Your Logged Check-ins ({activeRecord.logs.length})
                  </p>
                  {activeRecord.logs.length === 0 ? (
                    <p className="text-xs text-[#64748b]">
                      No workouts logged yet for this challenge. Use the quick buttons above to log
                      your first session.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#dce3ec] bg-white border border-[#dce3ec] rounded-md max-h-56 overflow-y-auto">
                      {activeRecord.logs.map((log) => (
                        <li
                          key={log.id}
                          className="px-3.5 py-2.5 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5 min-w-0">
                            <p className="text-xs font-semibold text-[#0f172a] font-mono tabular-nums">
                              +{log.amount}{' '}
                              {log.amount === 1
                                ? activeChallenge.unitSingular
                                : activeChallenge.unitLabel.toLowerCase()}
                            </p>
                            <p className="text-xs text-[#475569] truncate">{log.note}</p>
                            <p className="text-[11px] font-mono text-[#64748b]">{log.timestamp}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveLog(log.id)}
                            aria-label={`Remove ${log.note}`}
                            className="p-1.5 text-[#64748b] hover:text-[#B91C1C] transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right 7 Columns: Live Community Leaderboard */}
          <div className="lg:col-span-7 bg-white border border-[#dce3ec] rounded-md overflow-hidden">
            <div className="px-6 py-5 bg-[#ffffff] border-b border-[#dce3ec] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#e84e1b]" aria-hidden="true" />
                  <h2 className="text-base sm:text-lg font-semibold text-[#0f172a]">
                    Community Leaderboard · {activeChallenge.title}
                  </h2>
                </div>
                <p className="text-xs text-[#64748b]">
                  {entryAboveUser
                    ? `Log ${
                        Math.max(
                          1,
                          Math.round((entryAboveUser.progress - (currentUserRankEntry?.progress ?? 0)) * 10) / 10
                        )
                      } more ${activeChallenge.unitLabel.toLowerCase()} to pass ${entryAboveUser.memberName} (#${entryAboveUser.rank})`
                    : currentUserRankEntry
                      ? 'You currently lead this filtered leaderboard view.'
                      : 'Join this challenge on the left to add your name to the rankings.'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter leaderboard by gym batch"
                className="inline-flex p-1 bg-white border border-[#dce3ec] rounded-md self-start sm:self-auto"
              >
                {(['All Batches', 'Morning Batch', 'Evening Batch'] as const).map((batch) => (
                  <button
                    key={batch}
                    type="button"
                    role="tab"
                    aria-selected={leaderboardBatchFilter === batch}
                    onClick={() => setLeaderboardBatchFilter(batch)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      leaderboardBatchFilter === batch
                        ? 'bg-[#e84e1b] text-white font-semibold'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    {batch === 'All Batches'
                      ? 'All'
                      : batch === 'Morning Batch'
                        ? 'Morning'
                        : 'Evening'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#dce3ec] text-[11px] font-mono text-[#64748b] bg-[#FAFAFB]">
                    <th scope="col" className="py-3 pl-6 pr-3 font-medium">
                      Rank
                    </th>
                    <th scope="col" className="py-3 px-3 font-medium">
                      Member
                    </th>
                    <th scope="col" className="py-3 px-3 font-medium">
                      Batch
                    </th>
                    <th scope="col" className="py-3 px-3 font-medium text-right">
                      Progress
                    </th>
                    <th scope="col" className="py-3 pl-3 pr-6 font-medium text-right">
                      Completion
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce3ec]">
                  {rankedLeaderboard.map((row) => (
                    <tr
                      key={row.id}
                      className={row.isCurrentUser ? 'bg-[#fff1e9]' : 'bg-white'}
                    >
                      <td className="py-4 pl-6 pr-3 font-mono text-sm font-semibold tabular-nums whitespace-nowrap">
                        <span
                          className={
                            row.rank === 1
                              ? 'text-[#e84e1b]'
                              : row.isCurrentUser
                                ? 'text-[#0f172a]'
                                : 'text-[#475569]'
                          }
                        >
                          #{String(row.rank).padStart(2, '0')}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-[#0f172a]">
                            {row.memberName}
                          </span>
                          {row.isCurrentUser && (
                            <span className="text-xs font-mono font-semibold text-[#e84e1b]">
                              (You)
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#64748b]">
                          {row.neighborhood} · {row.streakDays}-day streak · {row.lastUpdated}
                        </p>
                      </td>

                      <td className="py-4 px-3 text-xs text-[#475569] whitespace-nowrap">
                        {row.batchSlot}
                      </td>

                      <td className="py-4 px-3 text-right font-mono text-sm font-semibold text-[#0f172a] tabular-nums whitespace-nowrap">
                        {row.progress} / {activeChallenge.target}{' '}
                        <span className="text-xs font-normal text-[#64748b]">
                          {activeChallenge.unitLabel}
                        </span>
                      </td>

                      <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2.5">
                          <div className="hidden sm:block w-20 h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                            <div
                              className={`h-full ${
                                row.pct >= 100
                                  ? 'bg-[#15803D]'
                                  : row.isCurrentUser
                                    ? 'bg-[#e84e1b]'
                                    : 'bg-[#e84e1b]'
                              }`}
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#0f172a] tabular-nums w-9 text-right">
                            {row.pct}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer inside leaderboard card linking to coaching / trial */}
            <div className="px-6 py-4 bg-[#eef2f6] border-t border-[#dce3ec] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#475569]">
                <Users className="w-4 h-4 text-[#e84e1b] shrink-0" aria-hidden="true" />
                <span>
                  Community leaderboard shows neighborhood benchmarks alongside your saved entries.
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectProgramForTrial(activeChallenge.recommendedProgram)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] whitespace-nowrap shrink-0"
              >
                <span>Train for This Challenge</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
