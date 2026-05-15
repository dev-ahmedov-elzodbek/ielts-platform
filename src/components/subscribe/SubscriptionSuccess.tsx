import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
export function SubscriptionSuccess() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20
        }}
        className="w-24 h-24 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mb-8">
        
        <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.2
        }}
        className="text-center max-w-md">
        
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
          Welcome to Pro!
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Your payment was successful. You now have full access to all premium
          features, unlimited mock exams, and AI feedback.
        </p>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-8 text-left shadow-sm">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
            What's next?
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shrink-0">
                1
              </div>
              Take a full mock exam to establish your baseline score.
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shrink-0">
                2
              </div>
              Try the Writing Task 2 simulator to get instant AI feedback.
            </li>
          </ul>
        </div>

        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center gap-2 w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-colors shadow-sm">
          
          Go to Dashboard <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </div>);

}