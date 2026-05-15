import React from 'react';
import { Save, AlertTriangle } from 'lucide-react';
export function PlatformSettings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Platform Settings
        </h1>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Feature Flags
          </h2>
          <p className="text-sm text-slate-500">
            Enable or disable beta features globally.
          </p>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-slate-900 dark:text-white">
                AI Feedback Engine (v2 Beta)
              </h3>
              <p className="text-sm text-slate-500">
                Use the new experimental LLM for writing feedback.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-slate-900 dark:text-white">
                New Speaking UI
              </h3>
              <p className="text-sm text-slate-500">
                Enable the updated waveform recording interface.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 dark:bg-rose-500/10 rounded-xl border border-rose-200 dark:border-rose-500/20 shadow-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-bold text-rose-900 dark:text-rose-400 flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5" /> Danger Zone
          </h2>
          <p className="text-sm text-rose-700 dark:text-rose-300 mb-4">
            Actions here can significantly impact the platform.
          </p>

          <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-lg border border-rose-100 dark:border-rose-500/30">
            <div>
              <h3 className="font-medium text-slate-900 dark:text-white">
                Maintenance Mode
              </h3>
              <p className="text-sm text-slate-500">
                Block all user access and show a maintenance screen.
              </p>
            </div>
            <button className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-medium transition-colors">
              Enable Maintenance
            </button>
          </div>
        </div>
      </div>
    </div>);

}