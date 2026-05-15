import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  DollarSign,
  Settings,
  FileText,
  Database,
  LogOut } from
'lucide-react';
const superAdminNav = [
{
  icon: LayoutDashboard,
  label: 'System Overview',
  path: '/superadmin'
},
{
  icon: Shield,
  label: 'Admin Management',
  path: '/superadmin/admins'
},
{
  icon: DollarSign,
  label: 'Financials',
  path: '/superadmin/financials'
},
{
  icon: Settings,
  label: 'Platform Settings',
  path: '/superadmin/settings'
},
{
  icon: FileText,
  label: 'Audit Log',
  path: '/superadmin/audit'
}];

export function SuperAdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Super Admin Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 hidden md:flex flex-col h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm">
            <Shield className="text-white w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-white block leading-none">
              IELTS Pro
            </span>
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">
              Super Admin
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {superAdminNav.map((item) =>
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/superadmin'}
            className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm ${isActive ? 'bg-amber-500/20 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`
            }>
            
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium">
            
            <LogOut className="w-5 h-5" />
            Exit Super Admin
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Amber Accent Strip */}
        <div className="h-1 w-full bg-amber-500"></div>

        {/* Topbar */}
        <header className="h-15 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 flex items-center justify-end px-4 sm:px-6">
          <div className="flex items-center gap-3 py-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-slate-900 dark:text-white leading-none">
                System Root
              </div>
              <div className="text-xs text-slate-500">Elevated Privileges</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-900/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold text-sm">
              SA
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>);

}