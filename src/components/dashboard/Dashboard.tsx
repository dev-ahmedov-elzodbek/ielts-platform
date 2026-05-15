import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip } from
'recharts';
import {
  ArrowRight,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  CheckCircle2,
  Clock,
  Target,
  Sparkles,
  ChevronRight } from
'lucide-react';
import { Link } from 'react-router-dom';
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

const progressData = [
{
  date: 'Week 1',
  score: 5.5
},
{
  date: 'Week 2',
  score: 6.0
},
{
  date: 'Week 3',
  score: 6.0
},
{
  date: 'Week 4',
  score: 6.5
},
{
  date: 'Current',
  score: 6.5
}];

const recentTests = [
{
  id: 1,
  title: 'Cambridge 18 Test 2',
  type: 'Reading',
  score: '7.0',
  date: 'Yesterday',
  icon: BookOpen,
  color: 'text-blue-500',
  bg: 'bg-blue-50 dark:bg-blue-500/10'
},
{
  id: 2,
  title: 'Academic Task 1: Bar Chart',
  type: 'Writing',
  score: '6.0',
  date: '2 days ago',
  icon: PenTool,
  color: 'text-amber-500',
  bg: 'bg-amber-50 dark:bg-amber-500/10'
},
{
  id: 3,
  title: 'Cambridge 17 Test 4',
  type: 'Listening',
  score: '7.5',
  date: '3 days ago',
  icon: Headphones,
  color: 'text-emerald-500',
  bg: 'bg-emerald-50 dark:bg-emerald-500/10'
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
export function Dashboard() {
  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="show">
      
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Welcome back, John
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            You're on track to hit your target band of 7.5.
          </p>
        </div>
        <Link
          to="/mock"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm">
          
          <PenTool className="w-4 h-4" />
          Take Mock Exam
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Score Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-500" />
              Current Estimate
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-full">
              Target: 7.5
            </span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
              6.5
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Overall Band Score
            </p>

            <div className="w-full h-48 mt-4 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={bandData}>
                  <PolarGrid
                    stroke="#e2e8f0"
                    className="dark:stroke-slate-700" />
                  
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
          </div>
        </motion.div>

        {/* AI Recommendation */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="font-semibold text-slate-900 dark:text-white">
              AI Recommended
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center">
                  <PenTool className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 dark:text-white">
                    Writing Task 2
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Focus: Coherence & Cohesion
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-2">
                Your recent essays show a need for better paragraph transitions.
                Practice this specific task to improve.
              </p>
              <Link
                to="/practice/writing/rec-1"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg text-sm font-medium transition-colors">
                
                Start Practice <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Weekly Goal
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  3 / 5 hours
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <motion.div
                  className="bg-emerald-500 h-2.5 rounded-full"
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: '60%'
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.5
                  }} />
                
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-slate-400" />
              Recent Activity
            </h2>
            <Link
              to="/results/latest"
              className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              
              View all
            </Link>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            {recentTests.map((test) =>
            <Link
              key={test.id}
              to={`/results/${test.id}`}
              className="group flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700/50">
              
                <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${test.bg}`}>
                
                  <test.icon className={`w-5 h-5 ${test.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {test.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {test.date}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {test.score}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Band
                  </div>
                </div>
              </Link>
            )}
          </div>
        </motion.div>
      </div>

      {/* Progress Chart */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
        
        <h2 className="font-semibold text-slate-900 dark:text-white mb-6">
          Score Progression
        </h2>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={progressData}
              margin={{
                top: 5,
                right: 20,
                bottom: 5,
                left: 0
              }}>
              
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
                className="dark:stroke-slate-800" />
              
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748b',
                  fontSize: 12
                }}
                dy={10} />
              
              <YAxis
                domain={[4, 9]}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748b',
                  fontSize: 12
                }}
                dx={-10} />
              
              <RechartsTooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                itemStyle={{
                  color: '#4f46e5',
                  fontWeight: 600
                }} />
              
              <Line
                type="monotone"
                dataKey="score"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: '#4f46e5',
                  strokeWidth: 2,
                  stroke: '#fff'
                }}
                activeDot={{
                  r: 6,
                  strokeWidth: 0
                }} />
              
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>);

}