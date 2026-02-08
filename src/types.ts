export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior';

export interface CandidateInput {
  candidateName: string;
  jobTitle: string;
  requiredSkills: string;
  experienceLevel: ExperienceLevel;
  candidateAnswers?: string;
}

export interface InterviewQuestion {
  id: string;
  number: number;
  text: string;
  category: 'technical' | 'scenario' | 'behavioral';
}

export interface AnswerEvaluation {
  questionId: string;
  questionNumber: number;
  questionText: string;
  candidateAnswer: string;
  score: number;
  reasoning: string;
  weakOrMissingSkills: string[];
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface SkillAssessment {
  skill: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillGapAnalysis {
  strengths: string[];
  weaknesses: string[];
  skillBreakdown: SkillAssessment[];
  actionableFeedback: string[];
}

export type Recommendation = 'Hire' | 'Needs Improvement' | 'Not Suitable';

export interface RecruiterDashboard {
  candidateName: string;
  jobTitle: string;
  requiredSkills: string[];
  experienceLevel: ExperienceLevel;
  questions: InterviewQuestion[];
  evaluations: AnswerEvaluation[];
  skillGapAnalysis: SkillGapAnalysis;
  topStrengths: string[];
  recommendation: Recommendation;
  recommendationReason: string;
}
