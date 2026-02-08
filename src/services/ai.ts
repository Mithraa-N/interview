import type {
  CandidateInput,
  RecruiterDashboard,
  InterviewQuestion,
  AnswerEvaluation,
  SkillGapAnalysis,
  SkillLevel,
  Recommendation,
} from '../types';

const SKILL_CATEGORIES = ['technical', 'scenario', 'behavioral'] as const;

function parseSkills(skills: string): string[] {
  return skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function generateQuestions(input: CandidateInput): InterviewQuestion[] {
  const skills = parseSkills(input.requiredSkills);
  const level = input.experienceLevel;
  const title = input.jobTitle;
  const count = level === 'Entry' ? 5 : level === 'Mid' ? 7 : 10;
  const questions: InterviewQuestion[] = [];
  const tech = skills.slice(0, 3).join(', ');
  for (let i = 0; i < count; i++) {
    const cat = SKILL_CATEGORIES[i % 3];
    const num = i + 1;
    let text = '';
    if (cat === 'technical') {
      text = `Describe your experience with ${tech || 'core technologies'} relevant to ${title}. How do you apply it in practice?`;
    } else if (cat === 'scenario') {
      text = `Describe a situation where you had to solve a complex problem in a ${title} context. What was the outcome?`;
    } else {
      text = `How do you handle tight deadlines or conflicting priorities when working on ${title}-related deliverables?`;
    }
    questions.push({
      id: `q-${num}`,
      number: num,
      text,
      category: cat,
    });
  }
  return questions;
}

function evaluateAnswers(
  input: CandidateInput,
  questions: InterviewQuestion[]
): AnswerEvaluation[] {
  const answers = input.candidateAnswers
    ? input.candidateAnswers
        .split(/(?=\d+\.|Q\d+\.)/i)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  return questions.map((q, i) => {
    const rawAnswer = answers[i] || 'No answer provided.';
    const answer = rawAnswer.replace(/^\d+\.\s*|^Q\d+\.\s*/i, '').trim() || rawAnswer;
    const score = answer && answer !== 'No answer provided.' ? 6 + Math.min(4, Math.floor(answer.length / 80)) : 3;
    const weakOrMissing: string[] = [];
    if (score < 7) weakOrMissing.push('Depth of response');
    if (q.category === 'technical' && answer.length < 100) weakOrMissing.push('Technical detail');
    return {
      questionId: q.id,
      questionNumber: q.number,
      questionText: q.text,
      candidateAnswer: answer,
      score: Math.min(10, score),
      reasoning: `Answer was ${answer.length > 50 ? 'substantive' : 'brief'}. Relevance to ${q.category} question: ${score >= 7 ? 'good' : 'could be stronger'}.`,
      weakOrMissingSkills: weakOrMissing,
    };
  });
}

function buildSkillGap(
  input: CandidateInput,
  evaluations: AnswerEvaluation[]
): SkillGapAnalysis {
  const skills = parseSkills(input.requiredSkills);
  const avgScore =
    evaluations.reduce((a, e) => a + e.score, 0) / (evaluations.length || 1);
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const breakdown = skills.map((skill, i) => {
    const level: SkillLevel = avgScore >= 8 ? 'Advanced' : avgScore >= 6 ? 'Intermediate' : 'Beginner';
    if (level === 'Advanced' || level === 'Intermediate') strengths.push(skill);
    else weaknesses.push(skill);
    return { skill, level, note: evaluations[i]?.reasoning?.slice(0, 60) };
  });
  if (strengths.length === 0 && skills.length) strengths.push('Willingness to learn');
  const actionableFeedback = [
    'Review role-specific technical concepts before the next interview.',
    'Prepare 2–3 concrete examples that demonstrate required skills.',
    weaknesses.length ? `Focus improvement on: ${weaknesses.slice(0, 3).join(', ')}.` : 'Maintain current preparation level.',
  ];
  return {
    strengths: [...new Set(strengths)],
    weaknesses: [...new Set(weaknesses)],
    skillBreakdown: breakdown,
    actionableFeedback,
  };
}

function getRecommendation(
  avgScore: number,
  skillGap: SkillGapAnalysis
): { recommendation: Recommendation; reason: string } {
  if (avgScore >= 7.5 && skillGap.weaknesses.length <= 1) {
    return { recommendation: 'Hire', reason: 'Strong alignment with role requirements and clear evidence of relevant skills.' };
  }
  if (avgScore >= 5.5) {
    return { recommendation: 'Needs Improvement', reason: 'Some relevant experience; recommend a follow-up or upskilling in identified gaps.' };
  }
  return { recommendation: 'Not Suitable', reason: 'Current responses do not meet the bar for this role; consider other positions or further experience.' };
}

export async function runInterviewPipeline(
  input: CandidateInput
): Promise<RecruiterDashboard> {
  const questions = generateQuestions(input);
  const evaluations = evaluateAnswers(input, questions);
  const skillGapAnalysis = buildSkillGap(input, evaluations);
  const avgScore =
    evaluations.reduce((a, e) => a + e.score, 0) / (evaluations.length || 1);
  const { recommendation, reason } = getRecommendation(avgScore, skillGapAnalysis);
  const topStrengths = skillGapAnalysis.strengths.slice(0, 5);
  if (topStrengths.length === 0) topStrengths.push('Potential to grow into role');

  return {
    candidateName: input.candidateName,
    jobTitle: input.jobTitle,
    requiredSkills: parseSkills(input.requiredSkills),
    experienceLevel: input.experienceLevel,
    questions,
    evaluations,
    skillGapAnalysis,
    topStrengths,
    recommendation,
    recommendationReason: reason,
  };
}

/**
 * Optional: Replace the logic above with a real LLM API call.
 * Example with OpenAI-style API:
 *
 * const response = await fetch('/api/interview', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify(input),
 * });
 * return response.json();
 */
