import { useEffect, useState } from 'react';
import { BarChart3, Check, MessageCircle, Plus, RotateCcw } from 'lucide-react';
import { COMMUNITY_POLLS } from '../data/gymData';

interface MemberSuggestion {
  id: string;
  topic: 'Class Timings' | 'Equipment Request';
  text: string;
  createdAt: string;
}

interface PersistedPollState {
  votes: Record<string, string>;
  suggestions: MemberSuggestion[];
}

const STORAGE_KEY = 'p1_fitness_member_polls_v1';

const WHATSAPP_SUGGESTION_URL =
  'https://wa.me/918819811000?text=Hi%20P1%20Fitness%20Raipur%2C%20I%20voted%20on%20the%20Member%20Poll%20and%20wanted%20to%20share%20a%20class%20timing%20or%20equipment%20request.';

function loadPollState(): PersistedPollState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { votes: {}, suggestions: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedPollState>;
    return {
      votes: parsed.votes && typeof parsed.votes === 'object' ? parsed.votes : {},
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 8) : [],
    };
  } catch {
    return { votes: {}, suggestions: [] };
  }
}

export function MemberPollSection() {
  const [pollState, setPollState] = useState<PersistedPollState>(loadPollState);
  const [suggestionTopic, setSuggestionTopic] = useState<'Class Timings' | 'Equipment Request'>(
    'Class Timings'
  );
  const [suggestionText, setSuggestionText] = useState('');
  const [suggestionError, setSuggestionError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pollState));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [pollState]);

  const handleCastVote = (pollId: string, optionId: string) => {
    setPollState((prev) => ({
      ...prev,
      votes: {
        ...prev.votes,
        [pollId]: optionId,
      },
    }));
  };

  const handleClearVote = (pollId: string) => {
    setPollState((prev) => {
      const nextVotes = { ...prev.votes };
      delete nextVotes[pollId];
      return {
        ...prev,
        votes: nextVotes,
      };
    });
  };

  const handleSubmitSuggestion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = suggestionText.trim();
    if (cleaned.length < 4) {
      setSuggestionError('Please enter at least 4 characters for your request.');
      return;
    }
    setSuggestionError('');

    const timeLabel = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
    }).format(new Date());

    const newItem: MemberSuggestion = {
      id: `sug-${Date.now()}`,
      topic: suggestionTopic,
      text: cleaned,
      createdAt: timeLabel,
    };

    setPollState((prev) => ({
      ...prev,
      suggestions: [newItem, ...prev.suggestions].slice(0, 6),
    }));
    setSuggestionText('');
  };

  const totalUserVotes = Object.keys(pollState.votes).length;

  return (
    <section
      id="member-poll"
      aria-labelledby="member-poll-heading"
      className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Member Poll · Community Input on Batches &amp; Floor Upgrades</p>
            <h2
              id="member-poll-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]"
            >
              Vote on Preferred Class Timings &amp; New Equipment Requests.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
              Shape what comes next at our Amlihdih / New Rajendra Nagar floor. Cast your vote
              below to see live community totals or add a custom request.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#64748b] tabular-nums shrink-0">
            <BarChart3 className="w-4 h-4 text-[#e84e1b]" aria-hidden="true" />
            <span>
              {totalUserVotes} of {COMMUNITY_POLLS.length} polls voted in this browser
            </span>
          </div>
        </div>

        {/* Two Interactive Polls Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COMMUNITY_POLLS.map((poll) => {
            const selectedOptionId = pollState.votes[poll.id];
            const hasVoted = Boolean(selectedOptionId);

            const totalVotes = poll.options.reduce(
              (sum, opt) => sum + opt.baseVotes + (selectedOptionId === opt.id ? 1 : 0),
              0
            );

            return (
              <div
                key={poll.id}
                className="bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#dce3ec]">
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-[#64748b] tabular-nums">
                        {poll.index}. {poll.topic}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#0f172a] leading-snug">
                        {poll.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">{poll.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs text-[#64748b] tabular-nums whitespace-nowrap shrink-0 pt-1">
                      {totalVotes} votes
                    </span>
                  </div>

                  {/* Interactive Poll Options */}
                  <div className="space-y-3" role="radiogroup" aria-label={poll.title}>
                    {poll.options.map((option) => {
                      const isSelected = selectedOptionId === option.id;
                      const optionVotes = option.baseVotes + (isSelected ? 1 : 0);
                      const pct = totalVotes > 0 ? Math.round((optionVotes / totalVotes) * 100) : 0;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleCastVote(poll.id, option.id)}
                          className={`w-full text-left rounded-md border p-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b] ${
                            isSelected
                              ? 'bg-[#fff1e9] border-[#e84e1b]'
                              : 'bg-white border-[#dce3ec] hover:border-[#94a3b8]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-[#0f172a]">
                                  {option.label}
                                </span>
                                {isSelected && (
                                  <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#e84e1b]">
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Your vote</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#64748b]">{option.detail}</p>
                            </div>

                            <span className="font-mono text-sm font-semibold text-[#0f172a] tabular-nums whitespace-nowrap shrink-0">
                              {pct}%
                            </span>
                          </div>

                          <div className="mt-3 space-y-1">
                            <div className="h-2 rounded-full bg-[#ECEEF3] overflow-hidden">
                              <div
                                className={`h-full transition-transform duration-200 ${
                                  isSelected ? 'bg-[#e84e1b]' : 'bg-[#e84e1b]'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <p className="text-[11px] font-mono text-[#64748b] tabular-nums">
                              {optionVotes} member votes
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#dce3ec] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#475569]">
                    {hasVoted
                      ? 'Vote recorded. Click another option above to switch anytime.'
                      : 'Select an option above to cast your vote.'}
                  </span>
                  {hasVoted && (
                    <button
                      type="button"
                      onClick={() => handleClearVote(poll.id)}
                      className="inline-flex items-center gap-1 font-medium text-[#64748b] hover:text-[#0f172a] transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear Vote</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Request / Suggestion Bar */}
        <div className="bg-[#fff8f5] border border-[#e84e1b] rounded-md p-6 sm:p-7 space-y-5 shadow-[0_2px_10px_rgba(232,78,27,0.10)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h3 className="flex items-start gap-2 text-base font-semibold text-[#0f172a]">
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e84e1b] shrink-0"
                />
                <span>Have a Specific Batch Timing or Machine Request Not Listed Above?</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                Log a custom request below or forward your suggestion straight to the P1 Fitness
                desk on WhatsApp.
              </p>
            </div>

            <a
              href={WHATSAPP_SUGGESTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Share Request on WhatsApp</span>
            </a>
          </div>

          <form
            onSubmit={handleSubmitSuggestion}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
          >
            <div className="md:col-span-3">
              <label htmlFor="poll-suggestion-topic" className="sr-only">
                Request Category
              </label>
              <select
                id="poll-suggestion-topic"
                value={suggestionTopic}
                onChange={(event) =>
                  setSuggestionTopic(
                    event.target.value as 'Class Timings' | 'Equipment Request'
                  )
                }
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              >
                <option value="Class Timings">Class Timing Request</option>
                <option value="Equipment Request">Gym Equipment Request</option>
              </select>
            </div>

            <div className="md:col-span-7 space-y-1">
              <label htmlFor="poll-suggestion-input" className="sr-only">
                Enter your class timing or equipment suggestion
              </label>
              <input
                id="poll-suggestion-input"
                type="text"
                maxLength={100}
                value={suggestionText}
                onChange={(event) => {
                  setSuggestionText(event.target.value);
                  if (suggestionError) setSuggestionError('');
                }}
                placeholder="e.g., Add 6:30 AM women's yoga batch or T-bar row attachment"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#0f172a] bg-white border border-[#cbd5e1] rounded-md focus:outline-none focus:border-[#e84e1b]"
              />
              {suggestionError && (
                <p className="text-xs text-[#B91C1C]" role="alert">
                  {suggestionError}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Submit</span>
              </button>
            </div>
          </form>

          {pollState.suggestions.length > 0 && (
            <div className="pt-4 border-t border-[#dce3ec] space-y-2.5">
              <p className="text-xs font-semibold text-[#0f172a]">
                Your Submitted Requests ({pollState.suggestions.length})
              </p>
              <ul className="divide-y divide-[#dce3ec] bg-white border border-[#dce3ec] rounded-md">
                {pollState.suggestions.map((item) => (
                  <li
                    key={item.id}
                    className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono font-semibold text-[#e84e1b]">
                        {item.topic}
                      </span>
                      <span aria-hidden="true" className="text-[#cbd5e1]">
                        ·
                      </span>
                      <span className="text-[#0f172a] font-medium">{item.text}</span>
                    </div>
                    <span className="font-mono text-[#64748b] tabular-nums">
                      {item.createdAt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
