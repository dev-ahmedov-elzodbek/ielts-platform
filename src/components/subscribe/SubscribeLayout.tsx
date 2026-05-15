import React, { useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Target, ArrowLeft } from 'lucide-react';
export function SubscribeLayout() {
  useEffect(() => {

    // Ensure dark mode is applied if needed, but for subscribe flow we can just let it inherit
  }, []);return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
          
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Target className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            IELTS Pro
          </span>
        </div>
        <div className="w-[120px]"></div> {/* Spacer for centering */}
      </header>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>);

}