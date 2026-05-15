import React from 'react';
import { CreditCard, TrendingUp, AlertCircle } from 'lucide-react';
export function SubscriptionsAdmin() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Subscriptions
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
            Active Subscriptions
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            3,210
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
            Monthly Recurring Revenue
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            $93,450
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
            Churn Rate (30d)
          </p>
          <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            2.4%
          </h3>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white">
            Recent Transactions
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Plan</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[1, 2, 3, 4, 5].map((i) =>
              <tr
                key={i}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    user{i}@example.com
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Pro (Monthly)
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    $29.00
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Oct {10 - i}, 2026
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
                      Succeeded
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}