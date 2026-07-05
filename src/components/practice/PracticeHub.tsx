import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Filter, BookOpen, Headphones, PenTool, Mic,
  Clock, Star, PlayCircle, Lock, X, Zap, RefreshCw,
} from 'lucide-react';
import { getPublishedTests } from '../../lib/testService';
import type { SkillType } from '../../lib/database.types';

// ── Fallback mock tests ───────────────────────────────────────
const MOCK_TESTS = [
  { id: '1', title: 'Cambridge 18 Test 1', skill_type: 'listening' as SkillType, duration_minutes: 30, difficulty: 'medium', tags: ['Academic', 'General'], is_premium: false, status: 'published', question_count: 40 },
  { id: '2', title: 'Cambridge 18 Test 1', skill_type: 'reading' as SkillType, duration_minutes: 60, difficulty: 'hard', tags: ['Academic'], is_premium: false, status: 'published', question_count: 40 },
  { id: '3', title: 'Task 1: Global Warming Trends', skill_type: 'writing' as SkillType, duration_minutes: 20, difficulty: 'medium', tags: ['Academic', 'Line Graph'], is_premium: true, status: 'published', question_count: 1 },
  { id: '4', title: 'Task 2: Technology in Education', skill_type: 'writing' as SkillType, duration_minutes: 40, difficulty: 'hard', tags: ['Essay', 'Opinion'], is_premium: true, status: 'published', question_count: 1 },
  { id: '5', title: 'Part 2: Describe a memorable journey', skill_type: 'speaking' as SkillType, duration_minutes: 15, difficulty: 'easy', tags: ['Travel', 'Personal'], is_premium: true, status: 'published', question_count: 3 },
  { id: '6', title: 'Cambridge 17 Test 4', skill_type: 'reading' as SkillType, duration_minutes: 60, difficulty: 'medium', tags: ['Academic'], is_premium: false, status: 'published', question_count: 40 },
];

const CATEGORIES = [
  { id: 'all', label: 'Hammasi' },
  { id: 'listening', label: 'Tinglash', icon: Headphones },
  { id: 'reading', label: "O'qish", icon: BookOpen },
  { id: 'writing', label: 'Yozish', icon: PenTool },
  { id: 'speaking', label: 'Gapirish', icon: Mic },
];

const SKILL_ICONS: Record<SkillType, React.FC<{ className?: string }>> = {
  listening: Headphones, reading: BookOpen, writing: PenTool, speaking: Mic,
};

const SKILL_COLORS: Record<SkillType, string> = {
  listening: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10',
  reading:   'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10',
  writing:   'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
  speaking:  'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10',
};

const DIFF_LABELS: Record<string, string> = { easy: 'Oson', medium: "O'rta", hard: 'Qiyin' };

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } };

// Merged test type (works for both DB and mock)
type DisplayTest = {
  id: string;
  title: string;
  skill_type: SkillType;
  duration_minutes: number;
  difficulty: string;
  tags: string[];
  is_premium: boolean;
  status: string;
  question_count?: number;
};

export function PracticeHub() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);
  const [dbTests, setDbTests] = useState<DisplayTest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await getPublishedTests();
      setDbTests(data as DisplayTest[]);
      setLoading(false);
    })();
  }, []);

  // Merge DB tests + mock fallbacks (DB takes priority)
  const allTests: DisplayTest[] = dbTests.length > 0 ? dbTests : (MOCK_TESTS as DisplayTest[]);

  const filtered = allTests.filter((t) => {
    const matchCat = activeCategory === 'all' || t.skill_type === activeCategory;
    const matchSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.tags ?? []).some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  const handleTestClick = (e: React.MouseEvent, test: DisplayTest) => {
    if (test.is_premium) { e.preventDefault(); setShowPaywall(true); }
  };

  return (
    <div className="space-y-8 relative">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
          Mashq markazi
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Ko'nikma bo'yicha test tanlang yoki kutubxonadan qidiring.
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Nom yoki teg bo'yicha qidiring..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white shadow-sm"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
          <Filter className="w-4 h-4" /> Filtr
        </button>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat.icon && <cat.icon className="w-4 h-4" />}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center py-20 gap-3 text-slate-500">
          <RefreshCw className="w-5 h-5 animate-spin" />
          <span>Testlar yuklanmoqda...</span>
        </div>
      ) : (
        <>
          {/* Test grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
            key={activeCategory + searchQuery}
          >
            {filtered.map((test) => {
              const Icon = SKILL_ICONS[test.skill_type];
              const colorClass = SKILL_COLORS[test.skill_type];
              const questionCount = (test as any).question_count ?? (test as any).questions?.length ?? '—';
              return (
                <motion.div variants={itemV} key={test.id}>
                  <Link
                    to={`/practice/${test.skill_type}/${test.id}`}
                    onClick={(e) => handleTestClick(e, test)}
                    className="group block h-full bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 relative overflow-hidden"
                  >
                    {test.is_premium && (
                      <div className="absolute top-4 right-4 text-amber-500 bg-amber-50 dark:bg-amber-500/10 p-1.5 rounded-lg">
                        <Lock className="w-4 h-4" />
                      </div>
                    )}
                    <div className="flex items-start justify-between mb-4 pr-8">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-xs font-medium text-slate-600 dark:text-slate-400">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {DIFF_LABELS[test.difficulty] ?? test.difficulty}
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {test.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {(test.tags ?? []).map((tag) => (
                        <span key={tag} className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
                      <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {test.duration_minutes} daq
                        </div>
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4" />
                          {questionCount} savol
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <PlayCircle className="w-5 h-5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Test topilmadi</h3>
              <p className="text-slate-500 dark:text-slate-400">Qidiruvni o'zgartiring yoki filtrni tozalang.</p>
            </div>
          )}
        </>
      )}

      {/* Paywall Modal */}
      <AnimatePresence>
        {showPaywall && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-md w-full overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="p-6 text-center relative">
                <button
                  onClick={() => setShowPaywall(false)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Premium kerak</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Bu test faqat Pro yoki Premium obunachilarga ochiq. Barcha testlarga kirish uchun obuna bo'ling.
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/subscribe')}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <Zap className="w-5 h-5" /> Obuna bo'lish
                  </button>
                  <button
                    onClick={() => setShowPaywall(false)}
                    className="w-full py-3 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    Keyinroq
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
