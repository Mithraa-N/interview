import type { RecruiterDashboard as DashboardType, Recommendation } from '../types';

const RECOMMENDATION_STYLES: Record<Recommendation, string> = {
  Hire:
    'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/50 dark:border-emerald-500/50',
  'Needs Improvement':
    'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-400/50 dark:border-amber-500/50',
  'Not Suitable':
    'bg-red-500/15 text-red-700 dark:text-red-300 border-red-400/50 dark:border-red-500/50',
};

interface RecruiterDashboardProps {
  data: DashboardType;
  onReset: () => void;
}

function SectionCard({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 shadow-lg shadow-slate-200/30 dark:shadow-slate-900/30 overflow-hidden ${className}`}
    >
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
        {title}
      </h2>
      <div className="p-6">{children}</div>
    </section>
  );
}

export function RecruiterDashboard({ data, onReset }: RecruiterDashboardProps) {
  const avgScore =
    data.evaluations.length > 0
      ? data.evaluations.reduce((a, e) => a + e.score, 0) / data.evaluations.length
      : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Recruiter dashboard
        </h1>
        <button
          type="button"
          onClick={onReset}
          className="px-5 py-2.5 text-sm font-medium rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          New candidate
        </button>
      </div>

      {/* Candidate & role summary */}
      <SectionCard title="Candidate & role">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <dt className="text-slate-500 dark:text-slate-400">Candidate name</dt>
            <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">{data.candidateName}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <dt className="text-slate-500 dark:text-slate-400">Job title</dt>
            <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">{data.jobTitle}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 sm:col-span-2">
            <dt className="text-slate-500 dark:text-slate-400">Required skills</dt>
            <dd className="text-slate-900 dark:text-white mt-0.5">{data.requiredSkills.join(', ') || '—'}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <dt className="text-slate-500 dark:text-slate-400">Experience level</dt>
            <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">{data.experienceLevel}</dd>
          </div>
        </dl>
      </SectionCard>

      {/* Overall recommendation */}
      <SectionCard title="Overall recommendation">
        <div className="flex flex-wrap items-start gap-4">
          <span
            className={`inline-flex items-center px-4 py-2 rounded-xl border text-sm font-semibold ${RECOMMENDATION_STYLES[data.recommendation]}`}
          >
            {data.recommendation}
          </span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">{avgScore.toFixed(1)}</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm">/ 10</span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {data.recommendationReason}
        </p>
      </SectionCard>

      {/* Top strengths */}
      <SectionCard title="Top strengths">
        <ul className="flex flex-wrap gap-2">
          {data.topStrengths.map((s, i) => (
            <li
              key={i}
              className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm font-medium"
            >
              {s}
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* Questions, answers, scores & reasoning */}
      <SectionCard title="Questions, answers & evaluation">
        <div className="space-y-5">
          {data.evaluations.map((ev) => (
            <div
              key={ev.questionId}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Q{ev.questionNumber}. {ev.questionText}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 italic">
                Answer: {ev.candidateAnswer || '—'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-sm font-medium">
                  Score: {ev.score}/10
                </span>
                {ev.weakOrMissingSkills.length > 0 && (
                  <span className="text-xs text-amber-600 dark:text-amber-400">
                    Gaps: {ev.weakOrMissingSkills.join(', ')}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {ev.reasoning}
              </p>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Skill gap analysis */}
      <SectionCard title="Skill gap analysis">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Strengths
            </h3>
            <ul className="space-y-1.5">
              {data.skillGapAnalysis.strengths.length
                ? data.skillGapAnalysis.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <span className="text-emerald-500">●</span> {s}
                    </li>
                  ))
                : ['—']}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Weaknesses
            </h3>
            <ul className="space-y-1.5">
              {data.skillGapAnalysis.weaknesses.length
                ? data.skillGapAnalysis.weaknesses.map((s, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <span className="text-amber-500">●</span> {s}
                    </li>
                  ))
                : ['—']}
            </ul>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
            Skill level (per required skill)
          </h3>
          <ul className="space-y-2">
            {data.skillGapAnalysis.skillBreakdown.map((s, i) => (
              <li
                key={i}
                className="flex justify-between items-center text-sm py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
              >
                <span className="font-medium text-slate-900 dark:text-white">{s.skill}</span>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  s.level === 'Advanced'
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : s.level === 'Intermediate'
                    ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                    : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400'
                }`}
                >
                  {s.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Actionable feedback
          </h3>
          <ul className="space-y-2">
            {data.skillGapAnalysis.actionableFeedback.map((f, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                <span className="text-indigo-500 mt-0.5">→</span> {f}
              </li>
            ))}
          </ul>
        </div>
      </SectionCard>
    </div>
  );
}
