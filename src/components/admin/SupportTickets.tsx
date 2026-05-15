import React from 'react';
import { MessageSquare, AlertCircle } from 'lucide-react';
export function SupportTickets() {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 shrink-0">
        Support Tickets
      </h1>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex">
        {/* Ticket List */}
        <div className="w-1/3 border-r border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
            <input
              type="text"
              placeholder="Search tickets..."
              className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white" />
            
          </div>
          <div className="flex-1 overflow-y-auto">
            {[1, 2, 3].map((i) =>
            <div
              key={i}
              className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-colors ${i === 1 ? 'bg-indigo-50 dark:bg-indigo-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
              
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium text-slate-900 dark:text-white text-sm">
                    Billing Issue #{1000 + i}
                  </span>
                  <span className="text-xs text-slate-500">2h ago</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mb-2">
                  I was charged twice for my Pro subscription...
                </p>
                <span className="px-2 py-0.5 bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 rounded text-[10px] font-bold uppercase tracking-wider">
                  High Priority
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Ticket Detail */}
        <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Billing Issue #1001
            </h2>
            <p className="text-sm text-slate-500">
              From: user@example.com • Pro Plan
            </p>
          </div>
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0"></div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm text-sm text-slate-700 dark:text-slate-300">
                Hi, I noticed two charges of $29 on my credit card statement
                this month. Can you please refund one of them?
              </div>
            </div>
          </div>
          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <textarea
              placeholder="Type your reply..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white resize-none"
              rows={3}>
            </textarea>
            <div className="flex justify-end mt-2">
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
                Send Reply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>);

}