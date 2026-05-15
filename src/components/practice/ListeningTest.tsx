import React, { useEffect, useState, useRef, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  ChevronLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  FileText } from
'lucide-react';
const mockQuestions = [
{
  id: 'q1',
  type: 'fill-blank',
  text: 'The customer wants to book a flight to ________.',
  answer: ''
},
{
  id: 'q2',
  type: 'fill-blank',
  text: 'The preferred departure date is ________.',
  answer: ''
},
{
  id: 'q3',
  type: 'multiple-choice',
  text: 'What type of ticket does the customer want?',
  options: ['Economy', 'Premium Economy', 'Business Class', 'First Class'],
  answer: ''
}];

export function ListeningTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  // Fake audio progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 0.5, 100));
      }, 1000);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);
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
    setIsSubmitted(true);
    setIsPlaying(false);
    // In a real app, we might navigate to results or show them inline
  };
  return (
    <div className="max-w-5xl mx-auto">
      {/* Test Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/practice')}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Listening Practice Test
            </h1>
            <p className="text-slate-500">Section 1 • Questions 1-10</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg font-bold ${timeLeft < 300 ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 animate-pulse' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}`}>
            
            <Clock className="w-5 h-5" />
            {formatTime(timeLeft)}
          </div>
          {!isSubmitted &&
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
            
              Submit Section
            </button>
          }
        </div>
      </div>

      {/* Audio Player */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 transition-colors shadow-md">
            
            {isPlaying ?
            <Pause className="w-6 h-6 fill-current" /> :

            <Play className="w-6 h-6 fill-current ml-1" />
            }
          </button>

          <div className="flex-1">
            <div className="flex justify-between text-sm text-slate-500 font-medium mb-2">
              <span>{formatTime(Math.floor(progress / 100 * 300))}</span>
              <span>05:00</span>
            </div>
            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden cursor-pointer relative">
              <div
                className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full transition-all duration-300 ease-linear"
                style={{
                  width: `${progress}%`
                }} />
              
            </div>
          </div>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors shrink-0">
            
            {isMuted ?
            <VolumeX className="w-6 h-6" /> :

            <Volume2 className="w-6 h-6" />
            }
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Questions Area */}
        <div className="flex-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
              Questions 1-3
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 italic">
              Complete the notes below. Write NO MORE THAN TWO WORDS for each
              answer.
            </p>

            <div className="space-y-8">
              {mockQuestions.map((q, index) =>
              <div key={q.id} className="flex gap-4">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    {q.type === 'fill-blank' ?
                  <div className="flex items-center flex-wrap gap-2 text-slate-900 dark:text-white text-lg">
                        {q.text.split('________').map((part, i, arr) =>
                    <Fragment key={i}>
                            <span>{part}</span>
                            {i < arr.length - 1 &&
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) =>
                        handleAnswerChange(q.id, e.target.value)
                        }
                        disabled={isSubmitted}
                        className="w-40 border-b-2 border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1 focus:outline-none focus:border-indigo-500 text-center font-medium disabled:opacity-50" />

                      }
                          </Fragment>
                    )}
                      </div> :

                  <div>
                        <p className="text-slate-900 dark:text-white font-medium mb-4 text-lg">
                          {q.text}
                        </p>
                        <div className="space-y-3">
                          {q.options?.map((opt, i) =>
                      <label
                        key={i}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${isSubmitted ? 'opacity-70 cursor-not-allowed' : 'hover:bg-slate-50 dark:hover:bg-slate-800'} ${answers[q.id] === opt ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10' : 'border-slate-200 dark:border-slate-700'}`}>
                        
                              <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          checked={answers[q.id] === opt}
                          onChange={(e) =>
                          handleAnswerChange(q.id, e.target.value)
                          }
                          disabled={isSubmitted}
                          className="mt-1 text-indigo-600 focus:ring-indigo-500" />
                        
                              <span className="text-slate-700 dark:text-slate-300">
                                {opt}
                              </span>
                            </label>
                      )}
                        </div>
                      </div>
                  }
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar / Transcript */}
        <div className="w-80 shrink-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden sticky top-24">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-500" />
                Transcript
              </h3>
            </div>

            <div className="p-6 h-[400px] overflow-y-auto">
              {!isSubmitted ?
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
                  <FileText className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-600" />
                  <p>Transcript is locked until you submit the test.</p>
                </div> :

              <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                  <p>
                    <strong>Agent:</strong> Good morning, Global Travel. How can
                    I help you?
                  </p>
                  <p>
                    <strong>Customer:</strong> Hi, I'd like to book a flight to{' '}
                    <span className="bg-yellow-200 dark:bg-yellow-500/30 px-1 rounded">
                      Tokyo
                    </span>
                    , please.
                  </p>
                  <p>
                    <strong>Agent:</strong> Certainly. And when would you like
                    to travel?
                  </p>
                  <p>
                    <strong>Customer:</strong> I'm looking at the{' '}
                    <span className="bg-yellow-200 dark:bg-yellow-500/30 px-1 rounded">
                      15th of November
                    </span>
                    .
                  </p>
                  <p>
                    <strong>Agent:</strong> Let me check availability. What
                    class of ticket are you looking for?
                  </p>
                  <p>
                    <strong>Customer:</strong> Just{' '}
                    <span className="bg-yellow-200 dark:bg-yellow-500/30 px-1 rounded">
                      Economy
                    </span>{' '}
                    is fine, thank you.
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>);

}