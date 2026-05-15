import React, { Children } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Cell } from
'recharts';
import {
  Trophy,
  Target,
  AlertCircle,
  Sparkles,
  BookOpen,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  XCircle } from
'lucide-react';
const bandData = [
{
  skill: 'Listening',
  score: 7.5,
  fullMark: 9
},
{
  skill: 'Reading',
  score: 7.0,
  fullMark: 9
},
{
  skill: 'Writing',
  score: 6.0,
  fullMark: 9
},
{
  skill: 'Speaking',
  score: 6.5,
  fullMark: 9
}];

const writingCriteria = [
{
  name: 'Task Achievement',
  score: 6.0
},
{
  name: 'Coherence & Cohesion',
  score: 5.5
},
{
  name: 'Lexical Resource',
  score: 6.5
},
{
  name: 'Grammar',
  score: 6.0
}];

const mistakes = [
{
  q: 12,
  type: 'Reading',
  text: 'The main reason for the decline was...',
  userAns: 'True',
  correctAns: 'Not Given',
  explanation:
  'The text mentions a decline, but does not state the *main* reason.'
},
{
  q: 24,
  type: 'Listening',
  text: 'The customer wanted to travel on...',
  userAns: '15th November',
  correctAns: '16th November',
  explanation:
  'The customer initially said 15th, but later corrected themselves to the 16th.'
}];

const vocab = [
{
  word: 'Ubiquitous',
  meaning: 'Present, appearing, or found everywhere.',
  context: 'Used in Reading Passage 2.'
},
{
  word: 'Mitigate',
  meaning: 'Make less severe, serious, or painful.',
  context: 'Suggested for Writing Task 2.'
},
{
  word: 'Paradigm',
  meaning: 'A typical example or pattern of something; a model.',
  context: 'Missed in Listening Section 4.'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24
    }
  }
};
export function Results() {
  const { id } = useParams();
  return (
    <motion.div
      className="space-y-8 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="show">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <Link
              to="/dashboard"
              className="hover:text-slate-900 dark:hover:text-white transition-colors">
              
              Dashboard
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Mock Exam Results</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Full Mock Exam #1
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Completed on Oct 10, 2026
          </p>
        </div>
        <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
          Download PDF Report
        </button>
      </div>

      {/* Score Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-1 bg-indigo-600 rounded-2xl p-8 text-white flex flex-col items-center justify-center text-center relative overflow-hidden shadow-lg">
          
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-indigo-400 opacity-20 rounded-full blur-xl"></div>

          <Trophy className="w-12 h-12 text-indigo-200 mb-4 relative z-10" />
          <h2 className="text-indigo-100 font-medium mb-2 relative z-10">
            Overall Band Score
          </h2>
          <div className="text-7xl font-bold mb-4 relative z-10">6.5</div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-sm font-medium relative z-10">
            <Target className="w-4 h-4" />
            Target: 7.5
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center gap-8">
          
          <div className="w-full sm:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={bandData}>
                <PolarGrid stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 9]}
                  tick={false}
                  axisLine={false} />
                
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.2} />
                
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full sm:w-1/2 grid grid-cols-2 gap-4">
            {bandData.map((skill) =>
            <div
              key={skill.skill}
              className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50">
              
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                  {skill.skill}
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {skill.score.toFixed(1)}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* AI Feedback & Writing Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">
              AI Improvement Plan
            </h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl">
              <h3 className="font-semibold text-amber-900 dark:text-amber-400 mb-2">
                Priority: Writing Coherence
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-300">
                Your essays lack clear paragraph transitions. Focus on using
                linking words (e.g., 'Furthermore', 'Consequently') to improve
                flow.
              </p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl">
              <h3 className="font-semibold text-blue-900 dark:text-blue-400 mb-2">
                Reading: True/False/Not Given
              </h3>
              <p className="text-sm text-blue-800 dark:text-blue-300">
                You lost 3 points here. Remember: 'Not Given' means the
                information is impossible to verify from the text, even if it
                might be true in reality.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
            Writing Task 2 Breakdown
          </h2>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={writingCriteria}
                layout="vertical"
                margin={{
                  top: 0,
                  right: 20,
                  bottom: 0,
                  left: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e2e8f0"
                  className="dark:stroke-slate-800" />
                
                <XAxis
                  type="number"
                  domain={[0, 9]}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  width={120}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <RechartsTooltip
                  cursor={{
                    fill: 'transparent'
                  }} />
                
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                  {writingCriteria.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.score < 6.0 ? '#f59e0b' : '#4f46e5'} />

                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Mistakes Review */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            Key Mistakes to Review
          </h2>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {mistakes.map((m, i) =>
          <div
            key={i}
            className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold shrink-0">
                  {m.q}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
                      {m.type}
                    </span>
                  </div>
                  <p className="text-slate-900 dark:text-white font-medium mb-4">
                    {m.text}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="p-3 rounded-lg border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10">
                      <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 text-sm font-medium mb-1">
                        <XCircle className="w-4 h-4" /> Your Answer
                      </div>
                      <p className="text-slate-800 dark:text-slate-200">
                        {m.userAns}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10">
                      <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-1">
                        <CheckCircle2 className="w-4 h-4" /> Correct Answer
                      </div>
                      <p className="text-slate-800 dark:text-slate-200">
                        {m.correctAns}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                    <strong>Explanation:</strong> {m.explanation}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Vocabulary List */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
        
        <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2 mb-6">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          Vocabulary to Learn
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vocab.map((v, i) =>
          <div
            key={i}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
            
              <h3 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                {v.word}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                {v.meaning}
              </p>
              <p className="text-xs text-slate-500 italic border-t border-slate-200 dark:border-slate-700 pt-2">
                {v.context}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>);

}