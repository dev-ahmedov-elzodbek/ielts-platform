import React from 'react';
import { Plus, Search, Filter, Edit2, Eye } from 'lucide-react';
const tests = [
{
  id: '1',
  title: 'Cambridge 18 Test 1',
  skill: 'Reading',
  status: 'Published',
  difficulty: 'Medium',
  completions: 1240
},
{
  id: '2',
  title: 'Task 2: Technology',
  skill: 'Writing',
  status: 'Published',
  difficulty: 'Hard',
  completions: 856
},
{
  id: '3',
  title: 'Part 2: Memorable Journey',
  skill: 'Speaking',
  status: 'Draft',
  difficulty: 'Easy',
  completions: 0
}];

export function ContentLibrary() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Content Library
        </h1>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Create New Test
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto hide-scrollbar">
          {['All', 'Listening', 'Reading', 'Writing', 'Speaking'].map(
            (tab, i) =>
            <button
              key={tab}
              className={`px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${i === 0 ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
              
                {tab}
              </button>

          )}
        </div>

        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex gap-4 bg-slate-50 dark:bg-slate-800/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search tests..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white" />
            
          </div>
          <button className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Skill</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Difficulty</th>
                <th className="px-6 py-3 font-medium">Completions</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {tests.map((test) =>
              <tr
                key={test.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {test.title}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {test.skill}
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`px-2 py-1 rounded text-xs font-medium ${test.status === 'Published' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'}`}>
                    
                      {test.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {test.difficulty}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {test.completions.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}