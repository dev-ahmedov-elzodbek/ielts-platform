import React, { useState, Children, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  Clock,
  Star,
  ChevronRight,
  PlayCircle,
  Lock,
  X,
  Zap } from
'lucide-react';
const categories = [
{
  id: 'all',
  label: 'All Skills'
},
{
  id: 'listening',
  label: 'Listening',
  icon: Headphones
},
{
  id: 'reading',
  label: 'Reading',
  icon: BookOpen
},
{
  id: 'writing',
  label: 'Writing',
  icon: PenTool
},
{
  id: 'speaking',
  label: 'Speaking',
  icon: Mic
}];

const mockTests = [
{
  id: 1,
  title: 'Cambridge 18 Test 1',
  skill: 'listening',
  duration: '30 min',
  difficulty: 'Medium',
  questions: 40,
  tags: ['Academic', 'General'],
  isPremium: false
},
{
  id: 2,
  title: 'Cambridge 18 Test 1',
  skill: 'reading',
  duration: '60 min',
  difficulty: 'Hard',
  questions: 40,
  tags: ['Academic'],
  isPremium: false
},
{
  id: 3,
  title: 'Task 1: Global Warming Trends',
  skill: 'writing',
  duration: '20 min',
  difficulty: 'Medium',
  questions: 1,
  tags: ['Academic', 'Line Graph'],
  isPremium: true
},
{
  id: 4,
  title: 'Task 2: Technology in Education',
  skill: 'writing',
  duration: '40 min',
  difficulty: 'Hard',
  questions: 1,
  tags: ['Essay', 'Opinion'],
  isPremium: true
},
{
  id: 5,
  title: 'Part 2: Describe a memorable journey',
  skill: 'speaking',
  duration: '15 min',
  difficulty: 'Easy',
  questions: 3,
  tags: ['Travel', 'Personal'],
  isPremium: true
},
{
  id: 6,
  title: 'Cambridge 17 Test 4',
  skill: 'reading',
  duration: '60 min',
  difficulty: 'Medium',
  questions: 40,
  tags: ['Academic'],
  isPremium: false
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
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
export function PracticeHub() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);
  const filteredTests = mockTests.filter((test) => {
    const matchesCategory =
    activeCategory === 'all' || test.skill === activeCategory;
    const matchesSearch =
    test.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.tags.some((tag) =>
    tag.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesCategory && matchesSearch;
  });
  const getSkillIcon = (skill: string) => {
    switch (skill) {
      case 'listening':
        return <Headphones className="w-5 h-5" />;
      case 'reading':
        return <BookOpen className="w-5 h-5" />;
      case 'writing':
        return <PenTool className="w-5 h-5" />;
      case 'speaking':
        return <Mic className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };
  const getSkillColor = (skill: string) => {
    switch (skill) {
      case 'listening':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10';
      case 'reading':
        return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10';
      case 'writing':
        return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10';
      case 'speaking':
        return 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10';
      default:
        return 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800';
    }
  };
  const handleTestClick = (e: React.MouseEvent, test: any) => {
    if (test.isPremium) {
      e.preventDefault();
      setShowPaywall(true);
    }
  };
  return (
    <div className="space-y-8 relative">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
          Practice Hub
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Choose a specific skill to practice or browse the library.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by book, topic, or task type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white shadow-sm" />
          
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-2">
        {categories.map((category) =>
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === category.id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
          
            {category.icon && <category.icon className="w-4 h-4" />}
            {category.label}
          </button>
        )}
      </div>

      {/* Test Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        key={activeCategory + searchQuery} // Re-trigger animation on filter change
      >
        {filteredTests.map((test) =>
        <motion.div variants={itemVariants} key={test.id}>
            <Link
            to={`/practice/${test.skill}/${test.id}`}
            onClick={(e) => handleTestClick(e, test)}
            className="group block h-full bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 relative overflow-hidden">
            
              {test.isPremium &&
            <div className="absolute top-4 right-4 text-amber-500 bg-amber-50 dark:bg-amber-500/10 p-1.5 rounded-lg">
                  <Lock className="w-4 h-4" />
                </div>
            }
              <div className="flex items-start justify-between mb-4 pr-8">
                <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${getSkillColor(test.skill)}`}>
                
                  {getSkillIcon(test.skill)}
                </div>
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  {test.difficulty}
                </div>
              </div>

              <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                {test.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {test.tags.map((tag) =>
              <span
                key={tag}
                className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                
                    {tag}
                  </span>
              )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {test.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    {test.questions} Qs
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <PlayCircle className="w-5 h-5" />
                </div>
              </div>
            </Link>
          </motion.div>
        )}
      </motion.div>

      {filteredTests.length === 0 &&
      <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
            No tests found
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            Try adjusting your search or filters.
          </p>
        </div>
      }

      {/* Paywall Modal */}
      <AnimatePresence>
        {showPaywall &&
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-md w-full overflow-hidden border border-slate-200 dark:border-slate-800">
            
              <div className="p-6 text-center relative">
                <button
                onClick={() => setShowPaywall(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                
                  <X className="w-5 h-5" />
                </button>

                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Unlock Premium Practice
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  This test is only available on the Pro plan. Upgrade to access
                  all mock tests, AI writing feedback, and the speaking
                  simulator.
                </p>

                <div className="space-y-3">
                  <button
                  onClick={() => navigate('/subscribe')}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
                  
                    <Zap className="w-5 h-5" /> View Plans
                  </button>
                  <button
                  onClick={() => setShowPaywall(false)}
                  className="w-full py-3 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                  
                    Maybe later
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </div>);

}