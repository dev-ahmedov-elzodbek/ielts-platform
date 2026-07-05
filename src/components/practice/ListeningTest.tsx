import { useEffect, useState, useRef, useCallback, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, Play, Pause, Volume2, VolumeX, FileText, AlertCircle } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { getTestWithQuestions, startSession, submitSession, calculateBandScore } from '../../lib/testService';
import type { Test, Question } from '../../lib/database.types';

// ── Fallback mock ─────────────────────────────────────────────
const MOCK_TEST: Partial<Test> = {
  title: 'Listening Practice Test 1',
  duration_minutes: 30,
  audio_transcript: `Agent: Good morning, Global Travel. How can I help you?

Customer: Hi, I'd like to book a flight to Tokyo, please.

Agent: Certainly. And when would you like to travel?

Customer: I'm looking at the 15th of November.

Agent: Let me check availability. What class of ticket are you looking for?

Customer: Just Economy is fine, thank you.`,
};

const MOCK_QUESTIONS: Omit<Question, 'id' | 'test_id' | 'created_at' | 'max_score'>[] = [
  {
    question_number: 1,
    question_type: 'fill-blank',
    question_text: 'The customer wants to book a flight to ________.',
    options: null,
    correct_answer: 'Tokyo',
    explanation: 'The customer says "I\'d like to book a flight to Tokyo."',
  },
  {
    question_number: 2,
    question_type: 'fill-blank',
    question_text: 'The preferred departure date is ________.',
    options: null,
    correct_answer: '15th of November',
    explanation: 'Customer says "I\'m looking at the 15th of November."',
  },
  {
    question_number: 3,
    question_type: 'multiple-choice',
    question_text: 'What type of ticket does the customer want?',
    options: ['Economy', 'Premium Economy', 'Business Class', 'First Class'],
    correct_answer: 'Economy',
    explanation: 'Customer says "Just Economy is fine."',
  },
];

const isUUID = (s: string) => /^[0-9a-f-]{36}$/i.test(s);

export function ListeningTest() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [test, setTest] = useState<Partial<Test> | null>(null);
  const [questions, setQuestions] = useState<Omit<Question, 'test_id' | 'created_at'>[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [startTime] = useState(Date.now());

  // Audio state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioError, setAudioError] = useState(false);
  // Fake progress for when there's no real audio
  const [fakeProgress, setFakeProgress] = useState(0);

  // ── Load test ──────────────────────────────────────────────
  useEffect(() => {
    if (!id) return;
    (async () => {
      if (isUUID(id)) {
        const { test: t, questions: qs, error: err } = await getTestWithQuestions(id);
        if (err || !t) { setError('Test topilmadi.'); setLoading(false); return; }
        setTest(t);
        setQuestions(qs);
        setTimeLeft((t.duration_minutes ?? 30) * 60);
        if (user) {
          const { data: sess } = await startSession(user.id, t.id!);
          if (sess) setSessionId(sess.id);
        }
      } else {
        setTest(MOCK_TEST);
        setQuestions(MOCK_QUESTIONS as any);
        setTimeLeft(1800);
      }
      setLoading(false);
    })();
  }, [id, user]);

  // Setup real audio element
  useEffect(() => {
    const audioUrl = (test as Test | null)?.audio_url;
    if (!audioUrl) return;
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    audio.onloadedmetadata = () => setDuration(audio.duration);
    audio.ontimeupdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
    };
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setAudioError(true);
    return () => { audio.pause(); };
  }, [test]);

  // Fake audio progress (when no real audio)
  useEffect(() => {
    const audioUrl = (test as Test | null)?.audio_url;
    if (audioUrl || !isPlaying || fakeProgress >= 100) return;
    const iv = setInterval(() => setFakeProgress((p) => Math.min(p + 0.4, 100)), 1000);
    return () => clearInterval(iv);
  }, [isPlaying, fakeProgress, test]);

  useEffect(() => {
    if (fakeProgress >= 100) setIsPlaying(false);
  }, [fakeProgress]);

  // ── Timer ──────────────────────────────────────────────────
  useEffect(() => {
    if (submitted || loading) return;
    const iv = setInterval(() => {
      setTimeLeft((prev) => { if (prev <= 1) { handleSubmit(true); return 0; } return prev - 1; });
    }, 1000);
    return () => clearInterval(iv);
  }, [submitted, loading]);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio && !audioError) {
      if (isPlaying) { audio.pause(); setIsPlaying(false); }
      else { audio.play().catch(() => setAudioError(true)); setIsPlaying(true); }
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) audioRef.current.muted = !isMuted;
    setIsMuted((m) => !m);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = pct * duration;
  };

  const handleAnswerChange = (qKey: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qKey]: value }));
  };

  // ── Submit ─────────────────────────────────────────────────
  const handleSubmit = useCallback(async (autoSubmit = false) => {
    if (submitted || submitting) return;
    if (!autoSubmit && !confirm('Testni topshirmoqchimisiz?')) return;
    setSubmitting(true);

    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    let correct = 0;
    const scoredAnswers = questions.map((q) => {
      const qKey = (q as any).id ?? String(q.question_number);
      const userAns = (answers[qKey] ?? '').trim().toLowerCase();
      const correctAns = (q.correct_answer ?? '').trim().toLowerCase();
      const isCorrect = userAns === correctAns;
      if (isCorrect) correct++;
      return { questionId: qKey, answer: answers[qKey] ?? '', isCorrect };
    });

    const bandScore = calculateBandScore(correct, questions.length);

    if (sessionId && isUUID(id!)) {
      const { data: session } = await submitSession({
        sessionId, answers: scoredAnswers, timeTakenSeconds: timeTaken, rawScore: correct, bandScore,
      });
      setSubmitting(false);
      setSubmitted(true);
      if (session) navigate(`/results/${session.id}`);
    } else {
      setSubmitting(false);
      setSubmitted(true);
    }
  }, [submitted, submitting, questions, answers, sessionId, id, startTime, navigate]);

  if (loading) return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
      <AlertCircle className="w-12 h-12 text-rose-500" />
      <p className="text-slate-700 dark:text-slate-300">{error}</p>
      <button onClick={() => navigate('/practice')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Orqaga</button>
    </div>
  );

  const audioUrl = (test as Test | null)?.audio_url;
  const displayProgress = audioUrl && !audioError ? progress : fakeProgress;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/practice')} className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{test?.title ?? 'Listening Test'}</h1>
            <p className="text-slate-500">{questions.length} ta savol</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold ${timeLeft < 300 ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 animate-pulse' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}`}>
            <Clock className="w-5 h-5" />
            {formatTime(timeLeft)}
          </div>
          {!submitted && (
            <button onClick={() => handleSubmit(false)} disabled={submitting} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-60">
              {submitting ? 'Topshirilmoqda...' : 'Topshirish'}
            </button>
          )}
        </div>
      </div>

      {/* Audio Player */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
        {audioError && (
          <p className="text-xs text-amber-600 dark:text-amber-400 mb-3 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> Audio URL ishlamadi — simulyatsiya rejimida
          </p>
        )}
        <div className="flex items-center gap-6">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 transition-colors shadow-md"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>

          <div className="flex-1">
            <div className="flex justify-between text-sm text-slate-500 font-medium mb-2">
              <span>{formatTime(audioUrl && !audioError ? currentTime : (fakeProgress / 100) * 300)}</span>
              <span>{formatTime(audioUrl && !audioError ? duration : 300)}</span>
            </div>
            <div
              className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden cursor-pointer relative"
              onClick={handleSeek}
            >
              <div
                className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full transition-all duration-300 ease-linear"
                style={{ width: `${displayProgress}%` }}
              />
            </div>
          </div>

          <button onClick={toggleMute} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors shrink-0">
            {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Questions */}
        <div className="flex-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
              Savollar 1–{questions.length}
            </h2>
            <div className="space-y-8">
              {questions.map((q, index) => {
                const qKey = (q as any).id ?? String(q.question_number);
                return (
                  <div key={qKey} className="flex gap-4">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      {q.question_type === 'fill-blank' ? (
                        <div className="flex items-center flex-wrap gap-2 text-slate-900 dark:text-white text-lg">
                          {q.question_text.split('________').map((part, i, arr) => (
                            <Fragment key={i}>
                              <span>{part}</span>
                              {i < arr.length - 1 && (
                                <input
                                  type="text"
                                  value={answers[qKey] ?? ''}
                                  onChange={(e) => handleAnswerChange(qKey, e.target.value)}
                                  disabled={submitted}
                                  className="w-40 border-b-2 border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1 focus:outline-none focus:border-indigo-500 text-center font-medium disabled:opacity-50"
                                />
                              )}
                            </Fragment>
                          ))}
                        </div>
                      ) : (
                        <div>
                          <p className="text-slate-900 dark:text-white font-medium mb-4 text-lg">{q.question_text}</p>
                          <div className="space-y-3">
                            {q.options?.map((opt, oi) => (
                              <label
                                key={oi}
                                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                                  submitted ? 'opacity-70 cursor-not-allowed' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                                } ${answers[qKey] === opt ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10' : 'border-slate-200 dark:border-slate-700'}`}
                              >
                                <input
                                  type="radio"
                                  name={qKey}
                                  value={opt}
                                  checked={answers[qKey] === opt}
                                  onChange={(e) => handleAnswerChange(qKey, e.target.value)}
                                  disabled={submitted}
                                  className="mt-1 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-slate-700 dark:text-slate-300">{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Transcript Sidebar */}
        <div className="w-80 shrink-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden sticky top-24">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Transkript</h3>
            </div>
            <div className="p-6 h-[400px] overflow-y-auto">
              {!submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
                  <FileText className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-600" />
                  <p className="text-sm">Transkript test topshirilgandan keyin ochiladi.</p>
                </div>
              ) : (
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {(test?.audio_transcript ?? '').split('\n\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
