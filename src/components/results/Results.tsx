import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Trophy, Target, AlertCircle, ChevronRight, CheckCircle2, XCircle, Clock, BookOpen, ArrowLeft } from 'lucide-react';
import { getSessionResults } from '../../lib/testService';
import type { SessionWithDetails, AnswerWithQuestion } from '../../lib/database.types';

// ── Mock fallback (preview mode) ─────────────────────────────
const MOCK_SESSION = {
  band_score: 7.0,
  raw_score: 28,
  time_taken_seconds: 2400,
  completed_at: new Date().toISOString(),
  tests: { title: 'Demo Reading Test', skill_type: 'reading', duration_minutes: 60 },
};
const MOCK_ANSWERS = [
  { questions: { question_number: 1, question_text: 'What was the main drawback of the "boneshaker"?', question_type: 'multiple-choice', explanation: 'Paragraph [2] states it was "incredibly uncomfortable."' }, user_answer: 'It lacked pedals.', is_correct: false, questions_correct_answer: 'It provided a very uncomfortable ride.' },
  { questions: { question_number: 2, question_text: 'The "penny-farthing" was designed to achieve greater ________.', question_type: 'fill-blank', explanation: '"The quest for greater speed" — paragraph [3].' }, user_answer: 'speed', is_correct: true, questions_correct_answer: 'speed' },
  { questions: { question_number: 3, question_text: 'The safety bicycle was invented before pneumatic tires.', question_type: 'true-false-not-given', explanation: 'They arrived together per paragraph [4].' }, user_answer: 'True', is_correct: false, questions_correct_answer: 'False' },
];

const formatTime = (s: number) =>
  `${Math.floor(s / 60)} daq ${s % 60} son`;

const bandColor = (score: number) => {
  if (score >= 7.5) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 6.5) return 'text-blue-600 dark:text-blue-400';
  if (score >= 5.5) return 'text-amber-600 dark:text-amber-400';
  return 'text-rose-600 dark:text-rose-400';
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } };

export function Results() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isPreview = id === 'preview' || id === 'latest';

  const [session, setSession] = useState<SessionWithDetails | null>(null);
  const [answers, setAnswers] = useState<AnswerWithQuestion[]>([]);
  const [loading, setLoading] = useState(!isPreview);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isPreview || !id) return;
    (async () => {
      const { session: s, answers: a, error: e } = await getSessionResults(id);
      if (e || !s) { setError('Natijalar topilmadi.'); setLoading(false); return; }
      setSession(s);
      setAnswers(a);
      setLoading(false);
    })();
  }, [id, isPreview]);

  if (loading) return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
      <AlertCircle className="w-12 h-12 text-rose-500" />
      <p className="text-slate-700 dark:text-slate-300">{error}</p>
      <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Dashboard</button>
    </div>
  );

  // Use real or mock data
  const bandScore = isPreview ? MOCK_SESSION.band_score : (session?.band_score ?? 0);
  const rawScore = isPreview ? MOCK_SESSION.raw_score : (session?.raw_score ?? 0);
  const timeTaken = isPreview ? MOCK_SESSION.time_taken_seconds : (session?.time_taken_seconds ?? 0);
  const testTitle = isPreview ? MOCK_SESSION.tests.title : (session?.tests?.title ?? 'Test');
  const completedAt = isPreview ? MOCK_SESSION.completed_at : (session?.completed_at ?? '');
  const displayAnswers: any[] = isPreview ? MOCK_ANSWERS : answers;
  const totalQ = displayAnswers.length;
  const correctCount = isPreview
    ? MOCK_ANSWERS.filter((a) => a.is_correct).length
    : answers.filter((a) => a.is_correct).length;
  const wrongAnswers = isPreview
    ? MOCK_ANSWERS.filter((a) => !a.is_correct)
    : answers.filter((a) => !a.is_correct);

  const radarData = [
    { skill: 'Band Score', score: bandScore, fullMark: 9 },
    { skill: "To'g'ri", score: (correctCount / Math.max(totalQ, 1)) * 9, fullMark: 9 },
    { skill: 'Davom etish', score: 9, fullMark: 9 },
  ];

  return (
    <motion.div className="space-y-8 max-w-5xl mx-auto" variants={container} initial="hidden" animate="show">
      {/* Breadcrumb */}
      <motion.div variants={item} className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/dashboard" className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span>Natijalar</span>
      </motion.div>

      {/* Title */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{testTitle}</h1>
          {completedAt && (
            <p className="text-slate-500 mt-1">
              {new Date(completedAt).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          )}
        </div>
        <button
          onClick={() => navigate('/practice')}
          className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
        >
          Yana mashq qilish
        </button>
      </motion.div>

      {/* Score overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main score */}
        <motion.div
          variants={item}
          className="lg:col-span-1 bg-indigo-600 rounded-2xl p-8 text-white flex flex-col items-center justify-center text-center relative overflow-hidden shadow-lg"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-indigo-400 opacity-20 rounded-full blur-xl" />
          <Trophy className="w-12 h-12 text-indigo-200 mb-4 relative z-10" />
          <h2 className="text-indigo-100 font-medium mb-2 relative z-10">Band Score</h2>
          <div className="text-7xl font-bold mb-2 relative z-10">{bandScore.toFixed(1)}</div>
          <p className="text-indigo-200 text-sm relative z-10">
            {correctCount}/{totalQ} to'g'ri javob
          </p>
        </motion.div>

        {/* Stats grid */}
        <motion.div variants={item} className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">To'g'ri</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{correctCount}</p>
              <p className="text-sm text-slate-500 mt-0.5">{totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0}%</p>
            </div>
            <div className="bg-rose-50 dark:bg-rose-500/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 mb-1">
                <XCircle className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Noto'g'ri</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalQ - correctCount}</p>
              <p className="text-sm text-slate-500 mt-0.5">{totalQ > 0 ? Math.round(((totalQ - correctCount) / totalQ) * 100) : 0}%</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Jami savol</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalQ}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Sarflangan vaqt</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{formatTime(timeTaken)}</p>
            </div>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-2">
              <span>Natija</span>
              <span className={`font-bold ${bandColor(bandScore)}`}>{bandScore.toFixed(1)} / 9.0</span>
            </div>
            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-indigo-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(bandScore / 9) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Wrong answers review */}
      {wrongAnswers.length > 0 && (
        <motion.div
          variants={item}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">
              Ko'rib chiqish kerak ({wrongAnswers.length} ta xato)
            </h2>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {wrongAnswers.map((a: any, i: number) => {
              const q = a.questions;
              const correctAns = isPreview ? (a as any).questions_correct_answer : q.correct_answer;
              return (
                <div key={i} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold shrink-0 text-sm">
                      {q.question_number}
                    </div>
                    <div className="flex-1">
                      <span className="inline-block text-xs font-medium px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded mb-3 capitalize">
                        {q.question_type?.replace(/-/g, ' ')}
                      </span>
                      <p className="text-slate-900 dark:text-white font-medium mb-4">{q.question_text}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                        <div className="p-3 rounded-lg border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10">
                          <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 text-xs font-semibold mb-1">
                            <XCircle className="w-3.5 h-3.5" /> Sizning javobingiz
                          </div>
                          <p className="text-slate-800 dark:text-slate-200 text-sm">{a.user_answer || '—'}</p>
                        </div>
                        <div className="p-3 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10">
                          <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> To'g'ri javob
                          </div>
                          <p className="text-slate-800 dark:text-slate-200 text-sm">{correctAns}</p>
                        </div>
                      </div>
                      {q.explanation && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                          <strong>Tushuntirish:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* All correct — celebration */}
      {wrongAnswers.length === 0 && totalQ > 0 && (
        <motion.div
          variants={item}
          className="bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 p-8 text-center"
        >
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-emerald-800 dark:text-emerald-300 mb-2">Mukammal natija!</h2>
          <p className="text-emerald-700 dark:text-emerald-400">Barcha {totalQ} ta savolga to'g'ri javob berdingiz!</p>
        </motion.div>
      )}

      {/* Radar chart */}
      <motion.div
        variants={item}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm"
      >
        <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Target className="w-5 h-5 text-indigo-500" />
          Natija tahlili
        </h2>
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <div className="w-64 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 9]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-4 text-sm">
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-slate-600 dark:text-slate-400">Band Score</span>
              <span className={`text-2xl font-bold ${bandColor(bandScore)}`}>{bandScore.toFixed(1)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-slate-600 dark:text-slate-400">Ham savol</span>
              <span className="font-bold text-slate-900 dark:text-white">{rawScore} / {totalQ}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-slate-600 dark:text-slate-400">Foiz</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {totalQ > 0 ? Math.round((Number(rawScore) / totalQ) * 100) : 0}%
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-slate-600 dark:text-slate-400">Vaqt</span>
              <span className="font-bold text-slate-900 dark:text-white">{formatTime(timeTaken)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div variants={item} className="flex gap-4 justify-center pb-8">
        <button
          onClick={() => navigate('/practice')}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors"
        >
          Yana mashq qilish
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Dashboard
        </button>
      </motion.div>
    </motion.div>
  );
}
