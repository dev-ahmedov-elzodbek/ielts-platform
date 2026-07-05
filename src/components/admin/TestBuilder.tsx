import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, Plus, Trash2, Save, Send, GripVertical,
  BookOpen, Headphones, PenTool, Mic, CheckCircle, AlertCircle,
  ChevronDown, ChevronUp, Info,
} from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import {
  getTestWithQuestions, createTest, updateTest, replaceTestQuestions,
} from '../../lib/testService';
import type { SkillType, Difficulty, QuestionType } from '../../lib/database.types';

// ── Local question shape (before saving) ──────────────────────
interface LocalQuestion {
  localId: string;
  question_type: QuestionType;
  question_text: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

const newQuestion = (): LocalQuestion => ({
  localId: Math.random().toString(36).slice(2),
  question_type: 'multiple-choice',
  question_text: '',
  options: ['', '', '', ''],
  correct_answer: '',
  explanation: '',
});

const SKILL_ICONS: Record<SkillType, React.FC<{ className?: string }>> = {
  listening: Headphones,
  reading: BookOpen,
  writing: PenTool,
  speaking: Mic,
};

const SKILL_COLORS: Record<SkillType, string> = {
  listening: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  reading: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
  writing: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  speaking: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400',
};

export function TestBuilder() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = Boolean(id);

  // ── Basic info state ──────────────────────────────────────
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skillType, setSkillType] = useState<SkillType>('reading');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [isPremium, setIsPremium] = useState(false);
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [tags, setTags] = useState('');

  // ── Content state ─────────────────────────────────────────
  const [passageText, setPassageText] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [audioTranscript, setAudioTranscript] = useState('');
  const [writingPrompt, setWritingPrompt] = useState('');
  const [speakingPrompt, setSpeakingPrompt] = useState('');

  // ── Questions state ───────────────────────────────────────
  const [questions, setQuestions] = useState<LocalQuestion[]>([newQuestion()]);
  const [expandedQ, setExpandedQ] = useState<string | null>(null);

  // ── UI state ──────────────────────────────────────────────
  const [activeSection, setActiveSection] = useState<'info' | 'content' | 'questions'>('info');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [loading, setLoading] = useState(isEditing);

  // ── Load existing test when editing ──────────────────────
  useEffect(() => {
    if (!id) return;
    (async () => {
      const { test, questions: dbQuestions, error } = await getTestWithQuestions(id);
      if (error || !test) {
        showToast('error', 'Test topilmadi');
        navigate('/admin/content');
        return;
      }
      setTitle(test.title);
      setDescription(test.description ?? '');
      setSkillType(test.skill_type);
      setDifficulty(test.difficulty);
      setDurationMinutes(test.duration_minutes);
      setIsPremium(test.is_premium);
      setStatus(test.status);
      setTags((test.tags ?? []).join(', '));
      setPassageText(test.passage_text ?? '');
      setAudioUrl(test.audio_url ?? '');
      setAudioTranscript(test.audio_transcript ?? '');
      setWritingPrompt(test.writing_prompt ?? '');
      setSpeakingPrompt(test.speaking_prompt ?? '');
      if (dbQuestions.length > 0) {
        setQuestions(dbQuestions.map((q) => ({
          localId: q.id,
          question_type: q.question_type,
          question_text: q.question_text,
          options: q.options ?? ['', '', '', ''],
          correct_answer: q.correct_answer ?? '',
          explanation: q.explanation ?? '',
        })));
        setExpandedQ(null);
      }
      setLoading(false);
    })();
  }, [id]);

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (publishNow = false) => {
    if (!title.trim()) {
      showToast('error', 'Test nomini kiriting');
      setActiveSection('info');
      return;
    }

    setSaving(true);
    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      skill_type: skillType,
      difficulty,
      duration_minutes: durationMinutes,
      is_premium: isPremium,
      status: publishNow ? 'published' as const : status,
      passage_text: passageText || null,
      audio_url: audioUrl || null,
      audio_transcript: audioTranscript || null,
      writing_prompt: writingPrompt || null,
      speaking_prompt: speakingPrompt || null,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      created_by: user?.id ?? null,
    };

    let testId = id;
    if (isEditing && id) {
      const { error } = await updateTest(id, payload);
      if (error) { showToast('error', error.message); setSaving(false); return; }
    } else {
      const { data, error } = await createTest(payload);
      if (error || !data) { showToast('error', error?.message ?? 'Xatolik'); setSaving(false); return; }
      testId = data.id;
    }

    // Save questions
    const questionsPayload = questions
      .filter((q) => q.question_text.trim())
      .map((q, i) => ({
        test_id: testId!,
        question_number: i + 1,
        question_type: q.question_type,
        question_text: q.question_text.trim(),
        options: q.options.filter(Boolean).length > 0 ? q.options.filter(Boolean) : null,
        correct_answer: q.correct_answer.trim() || null,
        explanation: q.explanation.trim() || null,
        max_score: 1,
      }));

    await replaceTestQuestions(testId!, questionsPayload);

    setSaving(false);
    showToast('success', publishNow ? 'Test nashr qilindi!' : 'Saqlandi!');
    setTimeout(() => navigate('/admin/content'), 1200);
  };

  const addQuestion = () => {
    const q = newQuestion();
    setQuestions((prev) => [...prev, q]);
    setExpandedQ(q.localId);
  };

  const removeQuestion = (localId: string) => {
    setQuestions((prev) => prev.filter((q) => q.localId !== localId));
    if (expandedQ === localId) setExpandedQ(null);
  };

  const updateQuestion = (localId: string, field: keyof LocalQuestion, value: any) => {
    setQuestions((prev) =>
      prev.map((q) => (q.localId === localId ? { ...q, [field]: value } : q))
    );
  };

  const updateOption = (localId: string, index: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId !== localId) return q;
        const opts = [...q.options];
        opts[index] = value;
        return { ...q, options: opts };
      })
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const SkillIcon = SKILL_ICONS[skillType];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-white font-medium transition-all ${
            toast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/content')}
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${SKILL_COLORS[skillType]}`}>
                <SkillIcon className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                {isEditing ? 'Testni tahrirlash' : 'Yangi test yaratish'}
              </h1>
            </div>
            {title && <p className="text-sm text-slate-500 mt-0.5 ml-9">{title}</p>}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saqlanmoqda...' : 'Qoralama'}
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            Nashr qilish
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        {(['info', 'content', 'questions'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setActiveSection(s)}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
              activeSection === s
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            {s === 'info' ? 'Asosiy ma\'lumot' : s === 'content' ? 'Kontent' : `Savollar (${questions.length})`}
          </button>
        ))}
      </div>

      {/* ── SECTION: Basic Info ─────────────────────────────── */}
      {activeSection === 'info' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Test nomi <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="masalan: Cambridge 18 Test 1 - Reading"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Tavsif
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Test haqida qisqacha ma'lumot..."
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Ko'nikma turi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['listening', 'reading', 'writing', 'speaking'] as SkillType[]).map((s) => {
                  const Icon = SKILL_ICONS[s];
                  return (
                    <button
                      key={s}
                      onClick={() => setSkillType(s)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 transition-colors text-sm font-medium capitalize ${
                        skillType === s
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {s === 'listening' ? 'Tinglash' : s === 'reading' ? 'O\'qish' : s === 'writing' ? 'Yozish' : 'Gapirish'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Qiyinlik darajasi
                </label>
                <div className="flex gap-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`flex-1 py-2 rounded-xl border-2 text-sm font-medium transition-colors capitalize ${
                        difficulty === d
                          ? d === 'easy'
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : d === 'medium'
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300'
                            : 'border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {d === 'easy' ? 'Oson' : d === 'medium' ? "O'rta" : 'Qiyin'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Vaqt (daqiqa)
                </label>
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  min={5}
                  max={180}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Teglar (vergul bilan ajrating)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Academic, IELTS, Cambridge"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                Sozlamalar
              </label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setIsPremium(!isPremium)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${isPremium ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${isPremium ? 'translate-x-5' : ''}`} />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Premium faqat</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setStatus(status === 'published' ? 'draft' : 'published')}
                    className={`relative w-11 h-6 rounded-full transition-colors ${status === 'published' ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${status === 'published' ? 'translate-x-5' : ''}`} />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                    {status === 'published' ? 'Nashr qilingan' : 'Qoralama'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SECTION: Content ────────────────────────────────── */}
      {activeSection === 'content' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8 space-y-6">
          {skillType === 'reading' && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                O'qish matni (passage)
              </label>
              <p className="text-xs text-slate-500 mb-3">
                Paragraflarni bo'sh qator bilan ajrating. [1], [2] kabi raqamlar qo'shing.
              </p>
              <textarea
                value={passageText}
                onChange={(e) => setPassageText(e.target.value)}
                rows={18}
                placeholder="[1] Birinchi paragraf matnini shu yerga kiriting...&#10;&#10;[2] Ikkinchi paragraf..."
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-mono text-sm resize-y leading-relaxed"
              />
              <p className="text-xs text-slate-400 mt-2">{passageText.split(/\s+/).filter(Boolean).length} so'z</p>
            </div>
          )}

          {skillType === 'listening' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Audio fayl URL
                </label>
                <input
                  type="url"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  placeholder="https://storage.supabase.co/... yoki boshqa audio URL"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Supabase Storage yoki CDN URL kiriting
                </p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Transkript (test topshirgandan keyin ko'rinadi)
                </label>
                <textarea
                  value={audioTranscript}
                  onChange={(e) => setAudioTranscript(e.target.value)}
                  rows={12}
                  placeholder="Agent: Good morning...&#10;Customer: Hi, I'd like to book..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-mono text-sm resize-y"
                />
              </div>
            </div>
          )}

          {skillType === 'writing' && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Yozma topshiriq
              </label>
              <textarea
                value={writingPrompt}
                onChange={(e) => setWritingPrompt(e.target.value)}
                rows={10}
                placeholder="Task 2: Some people think that... To what extent do you agree or disagree?"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm resize-y"
              />
            </div>
          )}

          {skillType === 'speaking' && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Speaking cue card / savol
              </label>
              <textarea
                value={speakingPrompt}
                onChange={(e) => setSpeakingPrompt(e.target.value)}
                rows={8}
                placeholder="Describe a memorable journey you have taken.&#10;You should say:&#10;- where you went&#10;- who you went with&#10;- what you did there"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm resize-y"
              />
            </div>
          )}
        </div>
      )}

      {/* ── SECTION: Questions ───────────────────────────────── */}
      {activeSection === 'questions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {questions.length} ta savol • Savollarni qo'shing yoki tahrirIang
            </p>
            <button
              onClick={addQuestion}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-colors"
            >
              <Plus className="w-4 h-4" /> Savol qo'shish
            </button>
          </div>

          {questions.map((q, index) => (
            <div
              key={q.localId}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
            >
              {/* Question header */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                onClick={() => setExpandedQ(expandedQ === q.localId ? null : q.localId)}
              >
                <GripVertical className="w-4 h-4 text-slate-300 shrink-0" />
                <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {q.question_text || <span className="text-slate-400 italic">Savol matni kiritilmagan</span>}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 capitalize">
                    {q.question_type === 'multiple-choice' ? 'Ko\'p tanlov' : q.question_type === 'fill-blank' ? 'Bo\'sh to\'ldirish' : q.question_type === 'true-false-not-given' ? 'Ha/Yo\'q/Aytilmagan' : 'Moslashtirish'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); removeQuestion(q.localId); }}
                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {expandedQ === q.localId ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>

              {/* Question editor */}
              {expandedQ === q.localId && (
                <div className="border-t border-slate-200 dark:border-slate-800 p-6 space-y-5 bg-slate-50 dark:bg-slate-950">
                  {/* Question type selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Savol turi
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {([
                        ['multiple-choice', "Ko'p tanlov"],
                        ['fill-blank', "Bo'sh to'ldirish"],
                        ['true-false-not-given', 'Ha/Yo\'q/Aytilmagan'],
                        ['matching', 'Moslashtirish'],
                      ] as [QuestionType, string][]).map(([type, label]) => (
                        <button
                          key={type}
                          onClick={() => {
                            updateQuestion(q.localId, 'question_type', type);
                            updateQuestion(q.localId, 'correct_answer', '');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            q.question_type === type
                              ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question text */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Savol matni
                      {q.question_type === 'fill-blank' && (
                        <span className="ml-2 text-indigo-500 normal-case font-normal">
                          (bo'sh joy uchun ________ ishlating)
                        </span>
                      )}
                    </label>
                    <textarea
                      value={q.question_text}
                      onChange={(e) => updateQuestion(q.localId, 'question_text', e.target.value)}
                      rows={3}
                      placeholder={
                        q.question_type === 'fill-blank'
                          ? 'The customer wants to book a flight to ________.'
                          : q.question_type === 'multiple-choice'
                          ? 'What was the main disadvantage of the boneshaker?'
                          : 'The safety bicycle was invented before pneumatic tires.'
                      }
                      className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm resize-none"
                    />
                  </div>

                  {/* Multiple choice options */}
                  {q.question_type === 'multiple-choice' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Javob variantlari (to'g'ri javobni belgilang)
                      </label>
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => (
                          <div key={oi} className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuestion(q.localId, 'correct_answer', opt)}
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                q.correct_answer === opt && opt
                                  ? 'border-emerald-500 bg-emerald-500'
                                  : 'border-slate-300 dark:border-slate-600'
                              }`}
                            >
                              {q.correct_answer === opt && opt && (
                                <div className="w-2.5 h-2.5 bg-white rounded-full" />
                              )}
                            </button>
                            <span className="w-5 text-xs font-bold text-slate-500">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => updateOption(q.localId, oi, e.target.value)}
                              placeholder={`${String.fromCharCode(65 + oi)} variant`}
                              className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Fill blank / True-False-NG correct answer */}
                  {(q.question_type === 'fill-blank' || q.question_type === 'matching') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        To'g'ri javob
                      </label>
                      <input
                        type="text"
                        value={q.correct_answer}
                        onChange={(e) => updateQuestion(q.localId, 'correct_answer', e.target.value)}
                        placeholder="masalan: Tokyo, 16th November..."
                        className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm"
                      />
                    </div>
                  )}

                  {q.question_type === 'true-false-not-given' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        To'g'ri javob
                      </label>
                      <div className="flex gap-2">
                        {['True', 'False', 'Not Given'].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => updateQuestion(q.localId, 'correct_answer', opt)}
                            className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-colors ${
                              q.correct_answer === opt
                                ? opt === 'True'
                                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                  : opt === 'False'
                                  ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300'
                                  : 'border-amber-500 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {opt === 'True' ? "Ha" : opt === 'False' ? "Yo'q" : 'Aytilmagan'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Explanation */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Tushuntirish (ixtiyoriy)
                    </label>
                    <textarea
                      value={q.explanation}
                      onChange={(e) => updateQuestion(q.localId, 'explanation', e.target.value)}
                      rows={2}
                      placeholder="Nima uchun shu javob to'g'ri..."
                      className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white text-sm resize-none"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}

          <button
            onClick={addQuestion}
            className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <Plus className="w-5 h-5" /> Yangi savol qo'shish
          </button>
        </div>
      )}
    </div>
  );
}
