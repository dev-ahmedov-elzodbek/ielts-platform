import React from 'react';
import { DollarSign, Users, Shield, Activity, Server } from 'lucide-react';
export function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        System Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-emerald-500" />
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Annual Run Rate
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            $1.12M
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Users
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            12,847
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Active Admins
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            4
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              System Health
            </span>
          </div>
          <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            99.9%
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">
            Service Status
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3">
                <Server className="w-5 h-5 text-slate-500" />
                <span className="font-medium text-slate-900 dark:text-white">
                  Main Database
                </span>
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 text-xs font-bold rounded uppercase">
                Healthy
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-slate-500" />
                <span className="font-medium text-slate-900 dark:text-white">
                  AI Scoring Engine
                </span>
              </div>
              <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 text-xs font-bold rounded uppercase">
                Degraded
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-slate-500" />
                <span className="font-medium text-slate-900 dark:text-white">
                  Payment Gateway
                </span>
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 text-xs font-bold rounded uppercase">
                Healthy
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center">
          <div className="text-center text-slate-500">
            <p className="mb-2">Geographic Distribution Map Placeholder</p>
            <div className="w-full h-48 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              Map View
            </div>
          </div>
        </div>
      </div>
    </div>);

}