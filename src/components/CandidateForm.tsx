import { useState } from 'react';
import type { CandidateInput, ExperienceLevel } from '../types';

const EXPERIENCE_OPTIONS: ExperienceLevel[] = ['Entry', 'Mid', 'Senior'];

interface CandidateFormProps {
  onSubmit: (input: CandidateInput) => void;
  isProcessing?: boolean;
}

const defaultForm: CandidateInput = {
  candidateName: '',
  jobTitle: '',
  requiredSkills: '',
  experienceLevel: 'Mid',
  candidateAnswers: '',
};

const inputBase =
  'w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400 dark:focus:border-indigo-500 transition-shadow';

export function CandidateForm({ onSubmit, isProcessing }: CandidateFormProps) {
  const [form, setForm] = useState<CandidateInput>(defaultForm);

  const handleChange = (field: keyof CandidateInput, value: string | ExperienceLevel) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-6 text-white">
          <h2 className="text-xl font-semibold tracking-tight">
            Candidate & role details
          </h2>
          <p className="text-indigo-100 text-sm mt-1">
            Enter details below to generate questions and run the evaluation.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2 sm:col-start-1">
              <label htmlFor="candidateName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Candidate name
              </label>
              <input
                id="candidateName"
                type="text"
                required
                value={form.candidateName}
                onChange={(e) => handleChange('candidateName', e.target.value)}
                className={`${inputBase} border-slate-300 dark:border-slate-600`}
                placeholder="e.g. Jane Smith"
              />
            </div>
            <div>
              <label htmlFor="jobTitle" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Job title
              </label>
              <input
                id="jobTitle"
                type="text"
                required
                value={form.jobTitle}
                onChange={(e) => handleChange('jobTitle', e.target.value)}
                className={`${inputBase} border-slate-300 dark:border-slate-600`}
                placeholder="e.g. Frontend Engineer"
              />
            </div>
            <div>
              <label htmlFor="requiredSkills" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Required skills
              </label>
              <input
                id="requiredSkills"
                type="text"
                required
                value={form.requiredSkills}
                onChange={(e) => handleChange('requiredSkills', e.target.value)}
                className={`${inputBase} border-slate-300 dark:border-slate-600`}
                placeholder="e.g. React, TypeScript, REST APIs"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Experience level
            </span>
            <div className="flex flex-wrap gap-3">
              {EXPERIENCE_OPTIONS.map((level) => (
                <label
                  key={level}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${
                    form.experienceLevel === level
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/30 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500'
                  }`}
                >
                  <input
                    type="radio"
                    name="experienceLevel"
                    value={level}
                    checked={form.experienceLevel === level}
                    onChange={() => handleChange('experienceLevel', level)}
                    className="sr-only"
                  />
                  <span className="font-medium">{level}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="candidateAnswers" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Candidate answers <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
              Leave empty to generate questions only. Otherwise paste answers (numbered or “Q1. …”).
            </p>
            <textarea
              id="candidateAnswers"
              rows={6}
              value={form.candidateAnswers ?? ''}
              onChange={(e) => handleChange('candidateAnswers', e.target.value)}
              className={`${inputBase} border-slate-300 dark:border-slate-600 resize-y min-h-[140px]`}
              placeholder="1. My experience with React includes...&#10;2. In a previous project..."
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:from-slate-400 disabled:to-slate-500 shadow-lg shadow-indigo-500/25 disabled:shadow-none transition-all duration-200 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden>
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing…
              </span>
            ) : (
              'Run interview evaluation'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
