import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Highlighter } from
'lucide-react';
const mockPassage = `
[1] The history of the bicycle is a fascinating journey of engineering and social change. Before the invention of the modern bicycle, early precursors like the "dandy horse" or "velocipede" were popular among the European elite in the early 19th century. These early machines lacked pedals and were propelled by the rider pushing their feet against the ground.

[2] It wasn't until the 1860s that French inventors added rotary cranks and pedals to the front wheel, creating what became known as the "boneshaker" due to its stiff wooden wheels and iron frame. Riding a boneshaker on the cobblestone streets of the era was an incredibly uncomfortable experience, yet it sparked a brief craze.

[3] The quest for greater speed led to the development of the "penny-farthing" in the 1870s. Characterized by a massive front wheel and a tiny rear wheel, the penny-farthing allowed riders to travel faster with each pedal stroke. However, it was notoriously dangerous; the high center of gravity meant that any sudden stop would pitch the rider forward over the handlebars.

[4] The true revolution came in the late 1880s with the introduction of the "safety bicycle." This design featured two wheels of equal size and a chain drive to the rear wheel. Coupled with the invention of pneumatic rubber tires by John Boyd Dunlop, the safety bicycle offered a comfortable, efficient, and relatively safe mode of transport. This innovation democratized mobility, particularly for women, for whom the bicycle became a symbol of independence and freedom.
`;
const mockQuestions = [
{
  id: 'q1',
  type: 'multiple-choice',
  text: 'What was the main drawback of the "boneshaker"?',
  options: [
  'It lacked pedals.',
  'It was too expensive for most people.',
  'It provided a very uncomfortable ride.',
  'It was dangerous due to a high center of gravity.'],

  answer: ''
},
{
  id: 'q2',
  type: 'fill-blank',
  text: 'The "penny-farthing" was designed primarily to achieve greater ________.',
  answer: ''
},
{
  id: 'q3',
  type: 'true-false-not-given',
  text: 'The safety bicycle was invented before pneumatic tires.',
  options: ['True', 'False', 'Not Given'],
  answer: ''
}];

export function ReadingTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isHighlighterActive, setIsHighlighterActive] = useState(false);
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
  const handleAnswerChange = (qId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: value
    }));
  };
  const handleSubmit = () => {
    // In a real app, this would submit to backend and navigate to results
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
              Reading Practice Test
            </h1>
            <p className="text-xs text-slate-500">
              Cambridge 18 Test 1 • Section 1
            </p>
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

      {/* Split Screen Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Passage */}
        <div className="w-1/2 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              The Evolution of the Bicycle
            </h2>
            <button
              onClick={() => setIsHighlighterActive(!isHighlighterActive)}
              className={`p-2 rounded-md transition-colors ${isHighlighterActive ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 'text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              title="Toggle Highlighter">
              
              <Highlighter className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 prose dark:prose-invert max-w-none">
            {mockPassage.split('\n\n').map((paragraph, idx) =>
            <p
              key={idx}
              className={`text-slate-700 dark:text-slate-300 leading-relaxed mb-6 ${isHighlighterActive ? 'selection:bg-amber-200 dark:selection:bg-amber-500/30' : ''}`}>
              
                {paragraph}
              </p>
            )}
          </div>
        </div>

        {/* Right: Questions */}
        <div className="w-1/2 bg-slate-50 dark:bg-slate-950 flex flex-col">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              Questions 1-3
            </h2>
            <p className="text-sm text-slate-500">
              Answer the questions based on the passage.
            </p>
          </div>
          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {mockQuestions.map((q, index) =>
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              
                <div className="flex gap-4">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 dark:text-white font-medium mb-4">
                      {q.text}
                    </p>

                    {q.type === 'multiple-choice' && q.options &&
                  <div className="space-y-3">
                        {q.options.map((opt, i) =>
                    <label
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                      
                            <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={(e) =>
                        handleAnswerChange(q.id, e.target.value)
                        }
                        className="mt-1 text-indigo-600 focus:ring-indigo-500" />
                      
                            <span className="text-slate-700 dark:text-slate-300">
                              {opt}
                            </span>
                          </label>
                    )}
                      </div>
                  }

                    {q.type === 'fill-blank' &&
                  <input
                    type="text"
                    value={answers[q.id] || ''}
                    onChange={(e) =>
                    handleAnswerChange(q.id, e.target.value)
                    }
                    placeholder="Type your answer here..."
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />

                  }

                    {q.type === 'true-false-not-given' && q.options &&
                  <div className="flex gap-4">
                        {q.options.map((opt, i) =>
                    <label
                      key={i}
                      className={`flex-1 text-center p-3 rounded-lg border cursor-pointer transition-colors ${answers[q.id] === opt ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-500/20 dark:border-indigo-500/50 dark:text-indigo-300 font-medium' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                      
                            <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={(e) =>
                        handleAnswerChange(q.id, e.target.value)
                        }
                        className="sr-only" />
                      
                            {opt}
                          </label>
                    )}
                      </div>
                  }
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Question Navigator Footer */}
          <div className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
            <div className="flex gap-2">
              {mockQuestions.map((q, idx) =>
              <button
                key={q.id}
                className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${answers[q.id] ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
                
                  {idx + 1}
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs border border-slate-200 dark:border-slate-700">
                  ←
                </kbd>{' '}
                Prev
              </span>
              <span className="flex items-center gap-1">
                Next{' '}
                <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs border border-slate-200 dark:border-slate-700">
                  →
                </kbd>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>);

}