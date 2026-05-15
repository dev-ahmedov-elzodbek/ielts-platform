import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MoreVertical, Shield } from 'lucide-react';
const users = [
{
  id: '1',
  name: 'Alice Smith',
  email: 'alice@example.com',
  plan: 'Pro',
  status: 'Active',
  target: '7.5',
  joined: 'Oct 1, 2026'
},
{
  id: '2',
  name: 'Bob Jones',
  email: 'bob@example.com',
  plan: 'Free',
  status: 'Active',
  target: '6.5',
  joined: 'Oct 5, 2026'
},
{
  id: '3',
  name: 'Charlie Brown',
  email: 'charlie@example.com',
  plan: 'Premium',
  status: 'Active',
  target: '8.0',
  joined: 'Sep 15, 2026'
},
{
  id: '4',
  name: 'Diana Prince',
  email: 'diana@example.com',
  plan: 'Pro',
  status: 'Suspended',
  target: '7.0',
  joined: 'Aug 20, 2026'
}];

export function UserManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          User Management
        </h1>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
          Export CSV
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <div className="flex gap-2">
            {['All', 'Free', 'Pro', 'Premium', 'Suspended'].map((filter) =>
            <button
              key={filter}
              className="px-3 py-1.5 text-sm font-medium rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              
                {filter}
              </button>
            )}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:border-indigo-500 dark:text-white" />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Plan</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Target</th>
                <th className="px-6 py-3 font-medium">Joined</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {users.map((user) =>
              <tr
                key={user.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`px-2 py-1 rounded text-xs font-medium ${user.plan === 'Premium' ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400' : user.plan === 'Pro' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                    
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`flex items-center gap-1.5 text-xs font-medium ${user.status === 'Active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    
                      <span
                      className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                    </span>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {user.target}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {user.joined}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                    to={`/admin/users/${user.id}`}
                    className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline mr-4">
                    
                      View
                    </Link>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                      <MoreVertical className="w-4 h-4" />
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