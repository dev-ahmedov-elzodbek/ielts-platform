export type SkillType = 'listening' | 'reading' | 'writing' | 'speaking';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type TestStatus = 'draft' | 'published';
export type QuestionType = 'multiple-choice' | 'fill-blank' | 'true-false-not-given' | 'matching';
export type SessionStatus = 'in_progress' | 'completed' | 'abandoned';

export interface Test {
  id: string;
  title: string;
  description: string | null;
  skill_type: SkillType;
  difficulty: Difficulty;
  duration_minutes: number;
  is_premium: boolean;
  status: TestStatus;
  passage_text: string | null;
  audio_url: string | null;
  audio_transcript: string | null;
  writing_prompt: string | null;
  speaking_prompt: string | null;
  tags: string[];
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Question {
  id: string;
  test_id: string;
  question_number: number;
  question_type: QuestionType;
  question_text: string;
  options: string[] | null;
  correct_answer: string | null;
  explanation: string | null;
  max_score: number;
  created_at: string;
}

export interface UserTestSession {
  id: string;
  user_id: string;
  test_id: string;
  status: SessionStatus;
  started_at: string;
  completed_at: string | null;
  time_taken_seconds: number | null;
  raw_score: number | null;
  band_score: number | null;
}

export interface UserAnswer {
  id: string;
  session_id: string;
  question_id: string;
  user_answer: string;
  is_correct: boolean | null;
  submitted_at: string;
}

export interface SessionWithDetails extends UserTestSession {
  tests: Test;
}

export interface AnswerWithQuestion extends UserAnswer {
  questions: Question;
}
