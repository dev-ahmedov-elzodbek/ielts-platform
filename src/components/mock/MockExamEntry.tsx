import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Clock,
  ShieldAlert,
  CheckCircle2,
  Headphones,
  BookOpen,
  PenTool,
  Mic } from
'lucide-react';
export function MockExamEntry() {
  const navigate = useNavigate();
  const handleStart = () => {
    // In a real app, this would start the full sequence
    navigate('/practice/listening/mock-1');
  };
  return (
    <div className="max-w-3xl mx-auto py-8">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        
        {/* Header Banner */}
        <div className="bg-indigo-600 px-8 py-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            {/* Abstract pattern placeholder */}
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse">
                  
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="1" />
                  
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <ShieldAlert className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 relative z-10">
            Full Mock Exam Simulation
          </h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto relative z-10">
            This is a strict, timed simulation of the real IELTS Academic exam.
            Ensure you have 2 hours and 45 minutes of uninterrupted time.
          </p>
        </div>

        <div className="p-8">
          {/* Exam Structure */}
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Exam Structure
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Listening
                </h3>
                <p className="text-sm text-slate-500">
                  30 minutes • 40 questions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Reading
                </h3>
                <p className="text-sm text-slate-500">
                  60 minutes • 40 questions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Writing
                </h3>
                <p className="text-sm text-slate-500">60 minutes • 2 tasks</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Speaking
                </h3>
                <p className="text-sm text-slate-500">
                  11-14 minutes • 3 parts
                </p>
              </div>
            </div>
          </div>

          {/* Rules */}
          <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl p-6 mb-10">
            <h3 className="font-bold text-rose-900 dark:text-rose-400 flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5" />
              Strict Simulation Rules
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-rose-800 dark:text-rose-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
                <span>
                  The timer cannot be paused once started. If you leave the
                  page, your progress will be lost.
                </span>
              </li>
              <li className="flex items-start gap-3 text-rose-800 dark:text-rose-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
                <span>
                  Navigation between sections is disabled. You must complete
                  them in order.
                </span>
              </li>
              <li className="flex items-start gap-3 text-rose-800 dark:text-rose-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
                <span>
                  Ensure your microphone and speakers/headphones are working
                  properly before starting.
                </span>
              </li>
            </ul>
          </div>

          {/* Action */}
          <div className="flex flex-col items-center border-t border-slate-200 dark:border-slate-800 pt-8">
            <button
              onClick={handleStart}
              className="w-full sm:w-auto px-12 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200 flex items-center justify-center gap-3">
              
              <Clock className="w-6 h-6" />
              Start Mock Exam
            </button>
            <p className="text-slate-500 mt-4 text-sm">
              Estimated completion time: 2 hours 45 minutes
            </p>
          </div>
        </div>
      </motion.div>
    </div>);

}