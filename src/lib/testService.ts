import { supabase } from './supabase';
import type {
  Test, Question, UserTestSession,
  SkillType, SessionWithDetails, AnswerWithQuestion,
} from './database.types';

// ── Band score calculator (Reading/Listening, max 40) ─────────
export function calculateBandScore(correct: number, total: number): number {
  if (total === 0) return 0;
  const pct = correct / total;
  if (pct >= 0.975) return 9.0;
  if (pct >= 0.925) return 8.5;
  if (pct >= 0.875) return 8.0;
  if (pct >= 0.800) return 7.5;
  if (pct >= 0.725) return 7.0;
  if (pct >= 0.625) return 6.5;
  if (pct >= 0.525) return 6.0;
  if (pct >= 0.450) return 5.5;
  if (pct >= 0.375) return 5.0;
  if (pct >= 0.300) return 4.5;
  if (pct >= 0.225) return 4.0;
  return 3.5;
}

// ── Tests ─────────────────────────────────────────────────────
export async function getPublishedTests(skillType?: SkillType) {
  let q = supabase
    .from('tests')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false });
  if (skillType) q = q.eq('skill_type', skillType);
  const { data, error } = await q;
  return { data: (data ?? []) as Test[], error };
}

export async function getAllTests() {
  const { data, error } = await supabase
    .from('tests')
    .select('*')
    .order('created_at', { ascending: false });
  return { data: (data ?? []) as Test[], error };
}

export async function getTestWithQuestions(testId: string) {
  const [{ data: test, error: te }, { data: questions, error: qe }] = await Promise.all([
    supabase.from('tests').select('*').eq('id', testId).single(),
    supabase.from('questions').select('*').eq('test_id', testId).order('question_number'),
  ]);
  return {
    test: test as Test | null,
    questions: (questions ?? []) as Question[],
    error: te || qe,
  };
}

export async function createTest(payload: Partial<Test>) {
  const { data, error } = await supabase.from('tests').insert(payload).select().single();
  return { data: data as Test | null, error };
}

export async function updateTest(testId: string, updates: Partial<Test>) {
  const { data, error } = await supabase
    .from('tests')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', testId)
    .select()
    .single();
  return { data: data as Test | null, error };
}

export async function deleteTest(testId: string) {
  const { error } = await supabase.from('tests').delete().eq('id', testId);
  return { error };
}

// ── Questions ─────────────────────────────────────────────────
export async function replaceTestQuestions(testId: string, questions: Omit<Question, 'id' | 'created_at'>[]) {
  await supabase.from('questions').delete().eq('test_id', testId);
  if (questions.length === 0) return { data: [], error: null };
  const { data, error } = await supabase.from('questions').insert(questions).select();
  return { data: (data ?? []) as Question[], error };
}

// ── Sessions ──────────────────────────────────────────────────
export async function startSession(userId: string, testId: string) {
  // Abandon previous in-progress sessions for this test
  await supabase
    .from('user_test_sessions')
    .update({ status: 'abandoned' })
    .eq('user_id', userId)
    .eq('test_id', testId)
    .eq('status', 'in_progress');

  const { data, error } = await supabase
    .from('user_test_sessions')
    .insert({ user_id: userId, test_id: testId, status: 'in_progress' })
    .select()
    .single();
  return { data: data as UserTestSession | null, error };
}

export interface SubmitPayload {
  sessionId: string;
  answers: { questionId: string; answer: string; isCorrect: boolean }[];
  timeTakenSeconds: number;
  rawScore: number;
  bandScore: number;
}

export async function submitSession(payload: SubmitPayload) {
  const { sessionId, answers, timeTakenSeconds, rawScore, bandScore } = payload;

  if (answers.length > 0) {
    await supabase.from('user_answers').insert(
      answers.map((a) => ({
        session_id: sessionId,
        question_id: a.questionId,
        user_answer: a.answer,
        is_correct: a.isCorrect,
      }))
    );
  }

  const { data, error } = await supabase
    .from('user_test_sessions')
    .update({
      status: 'completed',
      completed_at: new Date().toISOString(),
      time_taken_seconds: timeTakenSeconds,
      raw_score: rawScore,
      band_score: bandScore,
    })
    .eq('id', sessionId)
    .select()
    .single();

  return { data: data as UserTestSession | null, error };
}

export async function getSessionResults(sessionId: string) {
  const [{ data: session, error: se }, { data: answers, error: ae }] = await Promise.all([
    supabase.from('user_test_sessions').select('*, tests(*)').eq('id', sessionId).single(),
    supabase.from('user_answers').select('*, questions(*)').eq('session_id', sessionId),
  ]);
  return {
    session: session as SessionWithDetails | null,
    answers: (answers ?? []) as AnswerWithQuestion[],
    error: se || ae,
  };
}

export async function getUserHistory(userId: string) {
  const { data, error } = await supabase
    .from('user_test_sessions')
    .select('*, tests(*)')
    .eq('user_id', userId)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false })
    .limit(20);
  return { data: (data ?? []) as SessionWithDetails[], error };
}
