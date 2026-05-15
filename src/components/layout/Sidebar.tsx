import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  PenTool,
  BarChart2,
  User,
  GraduationCap,
  Zap,
} from 'lucide-react'
import { useAuth } from '../../lib/AuthContext'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'Practice Hub', path: '/practice' },
  { icon: PenTool, label: 'Mock Exam', path: '/mock' },
  { icon: BarChart2, label: 'Results', path: '/results/latest' },
  { icon: User, label: 'Profile', path: '/profile' },
]

export function Sidebar() {
  const { role } = useAuth()

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
          <GraduationCap className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
          IELTS Pro
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      {/* Admin / Superadmin panel linki */}
      {(role === 'admin' || role === 'superadmin') && (
        <div className="px-4 mb-2">
          <Link
            to={role === 'superadmin' ? '/superadmin' : '/admin'}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-amber-700 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors"
          >
            <GraduationCap className="w-5 h-5" />
            {role === 'superadmin' ? 'Super Admin Panel' : 'Admin Panel'}
          </Link>
        </div>
      )}

      <div className="p-4 mx-4 mb-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span className="text-sm font-bold text-indigo-900 dark:text-indigo-300">
            Free Plan
          </span>
        </div>
        <p className="text-xs text-indigo-700 dark:text-indigo-400 mb-3">
          Unlock all mock tests and AI feedback.
        </p>
        <Link
          to="/subscribe"
          className="block w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium text-center rounded-lg transition-colors"
        >
          Upgrade to Pro
        </Link>
      </div>

      <div className="p-4 mx-4 mb-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
          Next Exam
        </p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">14</p>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Days</p>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Oct 24, 2026</p>
      </div>
    </aside>
  )
}
