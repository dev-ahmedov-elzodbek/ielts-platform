import React from 'react';
import { Search } from 'lucide-react';
const logs = [
{
  id: 1,
  time: '2026-10-10 14:32:01',
  actor: 'admin@ielts.pro',
  action: 'Update User',
  target: 'user_12345',
  ip: '192.168.1.1'
},
{
  id: 2,
  time: '2026-10-10 13:15:22',
  actor: 'system',
  action: 'Subscription Renewed',
  target: 'sub_9876',
  ip: 'internal'
},
{
  id: 3,
  time: '2026-10-10 11:05:44',
  actor: 'super@ielts.pro',
  action: 'Toggle Feature Flag',
  target: 'flag_ai_v2',
  ip: '10.0.0.5'
},
{
  id: 4,
  time: '2026-10-09 09:22:10',
  actor: 'admin@ielts.pro',
  action: 'Publish Test',
  target: 'test_reading_c18',
  ip: '192.168.1.1'
}];

export function AuditLog() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Audit Log
      </h1>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search logs by actor or target..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white" />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm font-mono">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3 font-medium">Timestamp</th>
                <th className="px-6 py-3 font-medium">Actor</th>
                <th className="px-6 py-3 font-medium">Action</th>
                <th className="px-6 py-3 font-medium">Target</th>
                <th className="px-6 py-3 font-medium">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {logs.map((log) =>
              <tr
                key={log.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-slate-600 dark:text-slate-300">
                
                  <td className="px-6 py-3">{log.time}</td>
                  <td className="px-6 py-3 text-indigo-600 dark:text-indigo-400">
                    {log.actor}
                  </td>
                  <td className="px-6 py-3">{log.action}</td>
                  <td className="px-6 py-3 text-slate-500">{log.target}</td>
                  <td className="px-6 py-3 text-slate-400">{log.ip}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}