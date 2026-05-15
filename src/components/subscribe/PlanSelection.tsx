import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
export function PlanSelection() {
  const [isYearly, setIsYearly] = useState(false);
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          Upgrade your preparation
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Choose the plan that fits your goals. Upgrade to Pro for AI feedback
          and unlimited mock exams.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium ${!isYearly ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
            
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-7 bg-indigo-600 rounded-full relative p-1 transition-colors">
            
            <motion.div
              className="w-5 h-5 bg-white rounded-full shadow-sm"
              animate={{
                x: isYearly ? 28 : 0
              }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 30
              }} />
            
          </button>
          <span
            className={`text-sm font-medium flex items-center gap-2 ${isYearly ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
            
            Yearly{' '}
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 text-xs rounded-full font-bold">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Free
          </h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">
              $0
            </span>
            <span className="text-slate-500">/forever</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0" /> 2
              Full Mock Exams
            </li>
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0" /> Basic
              Reading & Listening
            </li>
            <li className="flex items-start gap-3 text-slate-400 dark:text-slate-600">
              <X className="w-5 h-5 shrink-0" /> No Writing Feedback
            </li>
            <li className="flex items-start gap-3 text-slate-400 dark:text-slate-600">
              <X className="w-5 h-5 shrink-0" /> No Speaking Simulator
            </li>
          </ul>
          <button
            disabled
            className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl font-medium text-center cursor-not-allowed">
            
            Current Plan
          </button>
        </div>

        {/* Pro */}
        <div className="bg-indigo-600 rounded-3xl p-8 border border-indigo-500 shadow-xl flex flex-col relative transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Most Popular
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-white">
              ${isYearly ? '23' : '29'}
            </span>
            <span className="text-indigo-200">/month</span>
          </div>
          {isYearly &&
          <p className="text-indigo-200 text-sm mb-4 -mt-4">
              Billed $276 yearly
            </p>
          }
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 text-indigo-100">
              <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />{' '}
              Unlimited Mock Exams
            </li>
            <li className="flex items-start gap-3 text-indigo-100">
              <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" /> AI
              Writing Feedback (10/mo)
            </li>
            <li className="flex items-start gap-3 text-indigo-100">
              <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />{' '}
              Speaking Simulator
            </li>
            <li className="flex items-start gap-3 text-indigo-100">
              <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />{' '}
              Vocabulary Builder
            </li>
          </ul>
          <Link
            to={`/subscribe/checkout?plan=pro&billing=${isYearly ? 'yearly' : 'monthly'}`}
            className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-indigo-600 rounded-xl font-bold text-center transition-colors shadow-sm">
            
            Choose Pro
          </Link>
        </div>

        {/* Premium */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Premium
          </h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">
              ${isYearly ? '79' : '99'}
            </span>
            <span className="text-slate-500">/month</span>
          </div>
          {isYearly &&
          <p className="text-slate-500 text-sm mb-4 -mt-4">
              Billed $948 yearly
            </p>
          }
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />{' '}
              Everything in Pro
            </li>
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> 4x
              Human Tutor Reviews
            </li>
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />{' '}
              1-on-1 Speaking Mock Test
            </li>
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> Band
              Score Guarantee
            </li>
          </ul>
          <Link
            to={`/subscribe/checkout?plan=premium&billing=${isYearly ? 'yearly' : 'monthly'}`}
            className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-medium text-center transition-colors">
            
            Choose Premium
          </Link>
        </div>
      </div>
    </div>);

}