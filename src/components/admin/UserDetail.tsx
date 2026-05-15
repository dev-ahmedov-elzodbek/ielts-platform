import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Calendar,
  CreditCard,
  Activity,
  Edit } from
'lucide-react';
export function UserDetail() {
  const { id } = useParams();
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/admin/users"
          className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
          
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          User Profile
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overview Card */}
        <div className="md:col-span-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-2xl mb-4">
              AS
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Alice Smith
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              alice@example.com
            </p>
            <span className="mt-3 px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400 rounded-full text-xs font-bold uppercase tracking-wider">
              Pro Plan
            </span>
          </div>

          <div className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-6">
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <Calendar className="w-4 h-4" /> Joined Oct 1, 2026
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <CreditCard className="w-4 h-4" /> MRR: $29.00
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <Activity className="w-4 h-4" /> Last active: 2 hours ago
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <button className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <Edit className="w-4 h-4" /> Edit Details
            </button>
            <button className="w-full py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg text-sm font-medium transition-colors">
              Suspend User
            </button>
          </div>
        </div>

        {/* Tabs Content */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800">
            {['Progress', 'Test History', 'Billing', 'Activity Log'].map(
              (tab, i) =>
              <button
                key={tab}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${i === 0 ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                
                  {tab}
                </button>

            )}
          </div>
          <div className="p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">
              Recent Tests
            </h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) =>
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      Cambridge 18 Test {i}
                    </div>
                    <div className="text-xs text-slate-500">
                      Reading • Oct {10 - i}, 2026
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-indigo-600 dark:text-indigo-400">
                      7.{5 - i}
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase">
                      Band
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

}