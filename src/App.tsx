import { useState } from 'react';
import { CandidateForm } from './components/CandidateForm';
import { RecruiterDashboard } from './components/RecruiterDashboard';
import { runInterviewPipeline } from './services/ai';
import type { CandidateInput, RecruiterDashboard as DashboardType } from './types';

function App() {
  const [dashboard, setDashboard] = useState<DashboardType | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: CandidateInput) => {
    setProcessing(true);
    setError(null);
    try {
      const result = await runInterviewPipeline(input);
      setDashboard(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Evaluation failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setDashboard(null);
    setError(null);
  };

  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      <header className="sticky top-0 z-10 border-b border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md py-5 px-6 shadow-sm">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              AI Interview Assistant
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Role-specific questions, evaluation, and recruiter dashboard
            </p>
          </div>
        </div>
      </header>

      <main className="py-10 px-4 pb-16">
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-300 text-sm shadow-sm">
            {error}
          </div>
        )}

        {dashboard ? (
          <RecruiterDashboard data={dashboard} onReset={handleReset} />
        ) : (
          <CandidateForm onSubmit={handleSubmit} isProcessing={processing} />
        )}
      </main>
    </div>
  );
}

export default App;
