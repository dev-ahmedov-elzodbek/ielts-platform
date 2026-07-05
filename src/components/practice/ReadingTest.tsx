import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, Highlighter, AlertCircle } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { getTestWithQuestions, startSession, submitSession, calculateBandScore } from '../../lib/testService';
import type { Test, Question } from '../../lib/database.types';

// ── Fallback mock data (used when test ID is not a UUID) ──────
const MOCK_TEST: Partial<Test> = {
  title: 'The Evolution of the Bicycle',
  duration_minutes: 60,
  passage_text: `[1] The history of the bicycle is a fascinating journey of engineering and social change. Before the invention of the modern bicycle, early precursors like the "dandy horse" were popular among the European elite in the early 19th century. These early machines lacked pedals and were propelled by the rider pushing their feet against the ground.

[2] It wasn't until the 1860s that French inventors added rotary cranks and pedals to the front wheel, creating what became known as the "boneshaker" due to its stiff wooden wheels and iron frame. Riding a boneshaker on the cobblestone streets of the era was an incredibly uncomfortable experience, yet it sparked a brief craze.

[3] The quest for greater speed led to the development of the "penny-farthing" in the 1870s. Characterized by a massive front wheel and a tiny rear wheel, the penny-farthing allowed riders to travel faster with each pedal stroke. However, it was notoriously dangerous; the high center of gravity meant that any sudden stop would pitch the rider forward over the handlebars.

[4] The true revolution came in the late 1880s with the introduction of the "safety bicycle." This design featured two wheels of equal size and a chain drive to the rear wheel. Coupled with the invention of pneumatic rubber tires by John Boyd Dunlop, the safety bicycle offered a comfortable, efficient, and relatively safe mode of transport.`,
};

const MOCK_QUESTIONS: Omit<Question, 'id' | 'test_id' | 'created_at' | 'max_score'>[] = [
  {
    question_number: 1,
    question_type: 'multiple-choice',
    question_text: 'What was the main drawback of the "boneshaker"?',
    options: ['It lacked pedals.', 'It was too expensive.', 'It provided a very uncomfortable ride.', 'It was dangerous due to a high center of gravity.'],
    correct_answer: 'It provided a very uncomfortable ride.',
    explanation: 'Paragraph [2] states the boneshaker had "stiff wooden wheels and iron frame" making it "incredibly uncomfortable."',
  },
  {
    question_number: 2,
    question_type: 'fill-blank',
    question_text: 'The "penny-farthing" was designed primarily to achieve greater ________.',
    options: null,
    correct_answer: 'speed',
    explanation: 'Paragraph [3]: "The quest for greater speed led to the development of the penny-farthing."',
  },
  {
    question_number: 3,
    question_type: 'true-false-not-given',
    question_text: 'The safety bicycle was invented before pneumatic tires.',
    options: ['True', 'False', 'Not Given'],
    correct_answer: 'False',
    explanation: 'Paragraph [4] says the safety bicycle came with "the invention of pneumatic rubber tires by John Boyd Dunlop" — they arrived together, and Dunlop\'s tires are listed as a coupled development.',
  },
];

const isUUID = (s: string) => /^[0-9a-f-]{36}$/i.test(s);

export function ReadingTest() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [test, setTest] = useState<Partial<Test> | null>(null);
  const [questions, setQuestions] = useState<Omit<Question, 'test_id' | 'created_at'>[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(3600);
  const [isHighlighterActive, setIsHighlighterActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [startTime] = useState(Date.now());

  // ── Load test ──────────────────────────────────────────────
  useEffect(() => {
    if (!id) return;
    (async () => {
      if (isUUID(id)) {
        const { test: t, questions: qs, error: err } = await getTestWithQuestions(id);
        if (err || !t) {
          setError("Test topilmadi. Orqaga qayting.");
          setLoading(false);
          return;
        }
        setTest(t);
        setQuestions(qs);
        setTimeLeft((t.duration_minutes ?? 60) * 60);

        if (user) {
          const { data: sess } = await startSession(user.id, t.id!);
          if (sess) setSessionId(sess.id);
        }
      } else {
        // Use mock data for legacy numeric IDs
        setTest(MOCK_TEST);
        setQuestions(MOCK_QUESTIONS as any);
        setTimeLeft(3600);
      }
      setLoading(false);
    })();
  }, [id, user]);

  // ── Timer ──────────────────────────────────────────────────
  useEffect(() => {
    if (submitted || loading) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { handleSubmit(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, loading]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleAnswerChange = (qId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  // ── Submit ─────────────────────────────────────────────────
  const handleSubmit = useCallback(async (autoSubmit = false) => {
    if (submitted || submitting) return;
    if (!autoSubmit && !confirm('Testni topshirmoqchimisiz?')) return;
    setSubmitting(true);

    const timeTaken = Math.floor((Date.now() - startTime) / 1000);

    // Grade answers
    let correct = 0;
    const scoredAnswers = questions.map((q) => {
      const qKey = (q as any).id ?? String(q.question_number);
      const userAnswer = (answers[qKey] ?? '').trim().toLowerCase();
      const correctAnswer = (q.correct_answer ?? '').trim().toLowerCase();
      const isCorrect = userAnswer === correctAnswer;
      if (isCorrect) correct++;
      return { questionId: qKey, answer: answers[qKey] ?? '', isCorrect };
    });

    const bandScore = calculateBandScore(correct, questions.length);

    if (sessionId && isUUID(id!)) {
      const { data: session } = await submitSession({
        sessionId,
        answers: scoredAnswers,
        timeTakenSeconds: timeTaken,
        rawScore: correct,
        bandScore,
      });
      setSubmitting(false);
      setSubmitted(true);
      if (session) navigate(`/results/${session.id}`);
    } else {
      setSubmitting(false);
      setSubmitted(true);
      navigate('/results/preview');
    }
  }, [submitted, submitting, questions, answers, sessionId, id, startTime, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <AlertCircle className="w-12 h-12 text-rose-500" />
        <p className="text-slate-700 dark:text-slate-300">{error}</p>
        <button onClick={() => navigate('/practice')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
          Orqaga
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] -mt-4 -mx-4 sm:-mx-6 lg:-mx-8">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/practice')}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold text-slate-900 dark:text-white truncate max-w-xs">
              {test?.title ?? 'Reading Test'}
            </h1>
            <p className="text-xs text-slate-500">
              {questions.length} ta savol • {submitted ? 'Topshirildi ✓' : "O'qish testi"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Progress */}
          <span className="text-sm text-slate-500 hidden sm:block">
            {Object.keys(answers).length}/{questions.length} javob
          </span>
          {/* Timer */}
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold ${
              timeLeft < 300
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 animate-pulse'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Clock className="w-5 h-5" />
            {formatTime(timeLeft)}
          </div>
          {!submitted && (
            <button
              onClick={() => handleSubmit(false)}
              disabled={submitting}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-60"
            >
              {submitting ? 'Topshirilmoqda...' : 'Topshirish'}
            </button>
          )}
        </div>
      </div>

      {/* Split screen */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Passage */}
        <div className="w-1/2 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200 truncate pr-4">
              {test?.title ?? 'Matn'}
            </h2>
            <button
              onClick={() => setIsHighlighterActive(!isHighlighterActive)}
              className={`p-2 rounded-md transition-colors shrink-0 ${
                isHighlighterActive
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                  : 'text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Highlighter"
            >
              <Highlighter className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 prose dark:prose-invert max-w-none">
            {(test?.passage_text ?? '').split('\n\n').map((para, i) => (
              <p
                key={i}
                className={`text-slate-700 dark:text-slate-300 leading-relaxed mb-6 ${
                  isHighlighterActive ? 'selection:bg-amber-200 dark:selection:bg-amber-500/30' : ''
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Questions */}
        <div className="w-1/2 bg-slate-50 dark:bg-slate-950 flex flex-col">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              Savollar 1–{questions.length}
            </h2>
            <p className="text-sm text-slate-500">Matn asosida javob bering</p>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {questions.map((q, index) => {
              const qKey = (q as any).id ?? String(q.question_number);
              return (
                <div
                  key={qKey}
                  className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="flex gap-4">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900 dark:text-white font-medium mb-4">{q.question_text}</p>

                      {q.question_type === 'multiple-choice' && q.options && (
                        <div className="space-y-2">
                          {q.options.map((opt, oi) => (
                            <label
                              key={oi}
                              className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                                answers[qKey] === opt
                                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
                                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              <input
                                type="radio"
                                name={qKey}
                                value={opt}
                                checked={answers[qKey] === opt}
                                onChange={(e) => handleAnswerChange(qKey, e.target.value)}
                                disabled={submitted}
                                className="mt-1 text-indigo-600"
                              />
                              <span className="text-slate-700 dark:text-slate-300 text-sm">{opt}</span>
                            </label>
                          ))}
                        </div>
                      )}

                      {q.question_type === 'fill-blank' && (
                        <input
                          type="text"
                          value={answers[qKey] ?? ''}
                          onChange={(e) => handleAnswerChange(qKey, e.target.value)}
                          disabled={submitted}
                          placeholder="Javobingizni kiriting..."
                          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white disabled:opacity-60"
                        />
                      )}

                      {q.question_type === 'true-false-not-given' && q.options && (
                        <div className="flex gap-3">
                          {q.options.map((opt, oi) => (
                            <label
                              key={oi}
                              className={`flex-1 text-center p-3 rounded-lg border cursor-pointer transition-colors text-sm font-medium ${
                                answers[qKey] === opt
                                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-500/20 dark:border-indigo-500/50 dark:text-indigo-300'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              <input
                                type="radio"
                                name={qKey}
                                value={opt}
                                checked={answers[qKey] === opt}
                                onChange={(e) => handleAnswerChange(qKey, e.target.value)}
                                disabled={submitted}
                                className="sr-only"
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Question navigator */}
          <div className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 flex items-center gap-2 flex-wrap">
            {questions.map((q, idx) => {
              const qKey = (q as any).id ?? String(q.question_number);
              return (
                <button
                  key={qKey}
                  className={`w-8 h-8 rounded-md text-xs font-medium transition-colors ${
                    answers[qKey]
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
