import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, Info, AlertCircle } from 'lucide-react';
export function WritingTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTask, setActiveTask] = useState<'task1' | 'task2'>('task1');
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [task1Text, setTask1Text] = useState('');
  const [task2Text, setTask2Text] = useState('');
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  const countWords = (text: string) => {
    return text.
    trim().
    split(/\s+/).
    filter((word) => word.length > 0).length;
  };
  const task1Words = countWords(task1Text);
  const task2Words = countWords(task2Text);
  const handleSubmit = () => {
    navigate('/results/latest');
  };
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] -mt-4 -mx-4 sm:-mx-6 lg:-mx-8">
      {/* Test Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/practice')}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold text-slate-900 dark:text-white">
              Writing Practice Test
            </h1>
            <p className="text-xs text-slate-500">Academic • Full Test</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold ${timeLeft < 300 ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 animate-pulse' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
            
            <Clock className="w-5 h-5" />
            {formatTime(timeLeft)}
          </div>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
            
            Submit Test
          </button>
        </div>
      </div>

      {/* Task Tabs */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex gap-8 shrink-0">
        <button
          onClick={() => setActiveTask('task1')}
          className={`py-4 font-medium text-sm border-b-2 transition-colors ${activeTask === 'task1' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
          
          Task 1 (20 mins)
        </button>
        <button
          onClick={() => setActiveTask('task2')}
          className={`py-4 font-medium text-sm border-b-2 transition-colors ${activeTask === 'task2' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
          
          Task 2 (40 mins)
        </button>
      </div>

      {/* Split Screen Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Prompt */}
        <div className="w-1/2 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
          <div className="flex-1 overflow-y-auto p-8">
            {activeTask === 'task1' ?
            <div className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-4 flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    You should spend about <strong>20 minutes</strong> on this
                    task.
                  </p>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="font-medium text-lg">
                    The chart below shows the percentage of households with
                    different numbers of cars in a European country between 1971
                    and 2001.
                  </p>
                  <p>
                    Summarise the information by selecting and reporting the
                    main features, and make comparisons where relevant.
                  </p>
                  <p className="font-medium">Write at least 150 words.</p>
                </div>

                {/* Placeholder for chart image */}
                <div className="w-full h-64 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                  <p className="text-slate-400 dark:text-slate-500 font-medium">
                    [ Bar Chart Image Placeholder ]
                  </p>
                </div>
              </div> :

            <div className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-4 flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    You should spend about <strong>40 minutes</strong> on this
                    task.
                  </p>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="font-medium text-lg">
                    Some people believe that technological developments lead to
                    the loss of traditional cultures. Others think that
                    technology can be used to protect and preserve these
                    cultures.
                  </p>
                  <p>Discuss both these views and give your own opinion.</p>
                  <p>
                    Give reasons for your answer and include any relevant
                    examples from your own knowledge or experience.
                  </p>
                  <p className="font-medium">Write at least 250 words.</p>
                </div>
              </div>
            }
          </div>
        </div>

        {/* Right: Writing Area */}
        <div className="w-1/2 bg-slate-50 dark:bg-slate-950 flex flex-col p-6">
          <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <textarea
              className="flex-1 w-full p-6 resize-none focus:outline-none focus:ring-0 bg-transparent text-slate-900 dark:text-slate-100 leading-relaxed"
              placeholder="Start typing your answer here..."
              value={activeTask === 'task1' ? task1Text : task2Text}
              onChange={(e) =>
              activeTask === 'task1' ?
              setTask1Text(e.target.value) :
              setTask2Text(e.target.value)
              } />
            

            {/* Word Count Footer */}
            <div className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono font-medium ${activeTask === 'task1' && task1Words < 150 || activeTask === 'task2' && task2Words < 250 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  
                  {activeTask === 'task1' ? task1Words : task2Words} words
                </span>
                <span className="text-slate-500 text-sm">
                  / {activeTask === 'task1' ? '150' : '250'} minimum
                </span>
              </div>

              {(activeTask === 'task1' && task1Words < 150 ||
              activeTask === 'task2' && task2Words < 250) &&
              <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                  <AlertCircle className="w-4 h-4" />
                  Under word limit
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>);

}