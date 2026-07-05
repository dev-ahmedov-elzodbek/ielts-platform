import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Edit2, Trash2, BookOpen, Headphones,
  PenTool, Mic, RefreshCw, Eye, EyeOff,
} from 'lucide-react';
import { getAllTests, deleteTest, updateTest } from '../../lib/testService';
import type { Test, SkillType } from '../../lib/database.types';

const SKILL_CONFIG: Record<SkillType, { label: string; color: string; Icon: React.FC<{ className?: string }> }> = {
  listening: { label: 'Tinglash', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400', Icon: Headphones },
  reading:   { label: "O'qish",   color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400', Icon: BookOpen },
  writing:   { label: 'Yozish',   color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400', Icon: PenTool },
  speaking:  { label: 'Gapirish', color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400', Icon: Mic },
};

const DIFF_COLORS: Record<string, string> = {
  easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
  hard: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400',
};

const FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: 'Hammasi' },
  { key: 'listening', label: 'Tinglash' },
  { key: 'reading', label: "O'qish" },
  { key: 'writing', label: 'Yozish' },
  { key: 'speaking', label: 'Gapirish' },
  { key: 'published', label: 'Nashr' },
  { key: 'draft', label: 'Qoralama' },
];

export function ContentLibrary() {
  const navigate = useNavigate();
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchTests = async () => {
    setLoading(true);
    const { data } = await getAllTests();
    setTests(data);
    setLoading(false);
  };

  useEffect(() => { fetchTests(); }, []);

  const filtered = tests.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (t.tags ?? []).some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    const matchFilter =
      filter === 'all' ||
      t.skill_type === filter ||
      t.status === filter;
    return matchSearch && matchFilter;
  });

  const handleDelete = async (test: Test) => {
    if (!confirm(`"${test.title}" ni o'chirishni xohlaysizmi?`)) return;
    setDeletingId(test.id);
    await deleteTest(test.id);
    setTests((prev) => prev.filter((t) => t.id !== test.id));
    setDeletingId(null);
  };

  const handleToggleStatus = async (test: Test) => {
    const newStatus = test.status === 'published' ? 'draft' : 'published';
    await updateTest(test.id, { status: newStatus });
    setTests((prev) => prev.map((t) => t.id === test.id ? { ...t, status: newStatus } : t));
  };

  const stats = {
    total: tests.length,
    published: tests.filter((t) => t.status === 'published').length,
    draft: tests.filter((t) => t.status === 'draft').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Kontent kutubxonasi</h1>
          <p className="text-sm text-slate-500 mt-1">
            {stats.total} ta test • {stats.published} nashr • {stats.draft} qoralama
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchTests}
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => navigate('/admin/content/new')}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Yangi test
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Jami testlar', value: stats.total, color: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' },
          { label: 'Nashr qilingan', value: stats.published, color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
          { label: 'Qoralama', value: stats.draft, color: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300' },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm font-medium opacity-80 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Filter tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                filter === f.key
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nom, tavsif yoki teg bo'yicha qidiring..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white"
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Test topilmadi</h3>
            <p className="text-slate-500 text-sm mb-4">Qidiruvni o'zgartiring yoki yangi test yarating</p>
            <button
              onClick={() => navigate('/admin/content/new')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-colors"
            >
              Yangi test yaratish
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-3 font-medium">Test nomi</th>
                  <th className="px-6 py-3 font-medium">Ko'nikma</th>
                  <th className="px-6 py-3 font-medium">Holat</th>
                  <th className="px-6 py-3 font-medium">Qiyinlik</th>
                  <th className="px-6 py-3 font-medium">Vaqt</th>
                  <th className="px-6 py-3 font-medium">Premium</th>
                  <th className="px-6 py-3 font-medium text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map((test) => {
                  const skill = SKILL_CONFIG[test.skill_type];
                  const Icon = skill.Icon;
                  return (
                    <tr key={test.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900 dark:text-white max-w-xs truncate">{test.title}</div>
                        {test.description && (
                          <div className="text-xs text-slate-500 truncate max-w-xs mt-0.5">{test.description}</div>
                        )}
                        {test.tags && test.tags.length > 0 && (
                          <div className="flex gap-1 mt-1 flex-wrap">
                            {test.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${skill.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                          {skill.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-medium ${
                            test.status === 'published'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                          }`}
                        >
                          {test.status === 'published' ? 'Nashr' : 'Qoralama'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded text-xs font-medium ${DIFF_COLORS[test.difficulty]}`}>
                          {test.difficulty === 'easy' ? 'Oson' : test.difficulty === 'medium' ? "O'rta" : 'Qiyin'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {test.duration_minutes} daq
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded text-xs font-medium ${test.is_premium ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                          {test.is_premium ? 'Premium' : 'Bepul'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => handleToggleStatus(test)}
                            title={test.status === 'published' ? "Qoralamaga o'tkazish" : 'Nashr qilish'}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors"
                          >
                            {test.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => navigate(`/admin/content/${test.id}/edit`)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(test)}
                            disabled={deletingId === test.id}
                            className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
