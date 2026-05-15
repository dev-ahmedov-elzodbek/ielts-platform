import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Star,
  ArrowRight,
  Target,
  Sparkles,
  Shield } from
'lucide-react';
export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Target className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
              IELTS Pro
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium hidden sm:block">
              
              Log in
            </Link>
            <Link
              to="/dashboard"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
              
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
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
            duration: 0.5
          }}>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 text-sm font-medium mb-8 border border-indigo-100 dark:border-indigo-500/20">
            <Sparkles className="w-4 h-4" /> AI-Powered IELTS Preparation
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Achieve your target <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              IELTS band.
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            The most comprehensive practice platform for Listening, Reading,
            Writing, and Speaking. Get instant AI feedback and realistic mock
            exams.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200 flex items-center justify-center gap-2">
              
              Start Practicing Free <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 sm:hidden">
              No credit card required
            </p>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 opacity-60 grayscale">
            {/* Logos placeholder */}
            <div className="text-xl font-bold font-serif">Cambridge</div>
            <div className="text-xl font-bold font-sans">British Council</div>
            <div className="text-xl font-bold font-mono">IDP</div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Master all four modules
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Practice with realistic interfaces that perfectly mimic the
              computer-delivered IELTS exam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <Headphones className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Listening
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                High-quality audio tracks with realistic accents. Practice map
                labeling, matching, and multiple-choice with instant grading.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> 40+ full practice tests
                </li>
                <li className="flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> Interactive transcripts
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Reading
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Split-screen interface just like the real exam. Highlight text,
                take notes, and master True/False/Not Given questions.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-blue-800 dark:text-blue-300">
                  <CheckCircle2 className="w-4 h-4" /> Academic & General
                  Training
                </li>
                <li className="flex items-center gap-2 text-sm text-blue-800 dark:text-blue-300">
                  <CheckCircle2 className="w-4 h-4" /> Highlighting tools
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-500/20 rounded-xl flex items-center justify-center mb-6">
                <PenTool className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Writing
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Get instant AI feedback on your Task 1 and Task 2 essays.
                Detailed breakdown of grammar, vocabulary, and coherence.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
                  <CheckCircle2 className="w-4 h-4" /> Instant band score
                  estimation
                </li>
                <li className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
                  <LineChartIcon className="w-4 h-4" /> Chart descriptions &
                  Essays
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-purple-50 dark:bg-purple-500/10 border border-purple-100 dark:border-purple-500/20">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <Mic className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Speaking
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Simulate the 3-part speaking test with our virtual examiner.
                Record your answers and compare with model band 9 responses.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-purple-800 dark:text-purple-300">
                  <CheckCircle2 className="w-4 h-4" /> Timed cue cards
                </li>
                <li className="flex items-center gap-2 text-sm text-purple-800 dark:text-purple-300">
                  <CheckCircle2 className="w-4 h-4" /> Pronunciation analysis
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Choose the plan that fits your preparation needs.
          </p>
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
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> 2
                Full Mock Exams
              </li>
              <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />{' '}
                Basic Reading & Listening
              </li>
              <li className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> No
                Writing Feedback
              </li>
            </ul>
            <Link
              to="/subscribe"
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-medium text-center transition-colors">
              
              Get Started
            </Link>
          </div>

          {/* Pro */}
          <div className="bg-indigo-600 rounded-3xl p-8 border border-indigo-500 shadow-xl flex flex-col relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-white">$29</span>
              <span className="text-indigo-200">/month</span>
            </div>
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
              to="/subscribe"
              className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-indigo-600 rounded-xl font-bold text-center transition-colors shadow-sm">
              
              Start 7-Day Trial
            </Link>
          </div>

          {/* Premium */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Premium
            </h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">
                $99
              </span>
              <span className="text-slate-500">/month</span>
            </div>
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
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />{' '}
                Band Score Guarantee
              </li>
            </ul>
            <Link
              to="/subscribe"
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-medium text-center transition-colors">
              
              Upgrade to Premium
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Target className="text-indigo-500 w-6 h-6" />
              <span className="font-bold text-xl tracking-tight text-white">
                IELTS Pro
              </span>
            </div>
            <p className="max-w-sm mb-6">
              The smartest way to prepare for your IELTS exam. Practice, get
              feedback, and achieve your target band.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-center md:text-left">
          © 2026 IELTS Pro. All rights reserved. IELTS is a registered
          trademark of University of Cambridge, the British Council, and IDP
          Education Australia. This site is not affiliated with them.
        </div>
      </footer>
    </div>);

}
// Helper icon for Writing feature
function LineChartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>);

}