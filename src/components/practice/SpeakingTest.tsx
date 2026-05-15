import React, { useEffect, useState, memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Square,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle } from
'lucide-react';
const parts = [
{
  id: 1,
  title: 'Part 1: Introduction & Interview',
  duration: '4-5 minutes',
  questions: [
  "Let's talk about your hometown. Where is your hometown?",
  'What do you like most about it?',
  'Is there anything you dislike about it?']

},
{
  id: 2,
  title: 'Part 2: Long Turn (Cue Card)',
  duration: '3-4 minutes',
  cueCard: {
    topic: 'Describe a memorable journey you have made.',
    points: [
    'where you went',
    'how you traveled',
    'why you went on the journey',
    'and explain why it was memorable.'],

    prepTime: 60,
    speakTime: 120 // seconds
  }
},
{
  id: 3,
  title: 'Part 3: Two-way Discussion',
  duration: '4-5 minutes',
  questions: [
  'How has travel changed since your parents were young?',
  'What impact does tourism have on local communities?',
  'Do you think people will travel more or less in the future?']

}];

export function SpeakingTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPart, setCurrentPart] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPrepTime, setIsPrepTime] = useState(false);
  const [prepTimeLeft, setPrepTimeLeft] = useState(0);
  const [completedParts, setCompletedParts] = useState<number[]>([]);
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPrepTime && prepTimeLeft > 0) {
      interval = setInterval(() => {
        setPrepTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isPrepTime && prepTimeLeft === 0) {
      setIsPrepTime(false);
      // Auto-start recording after prep
      startRecording();
    }
    return () => clearInterval(interval);
  }, [isPrepTime, prepTimeLeft]);
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
  };
  const stopRecording = () => {
    setIsRecording(false);
    if (!completedParts.includes(currentPart)) {
      setCompletedParts([...completedParts, currentPart]);
    }
  };
  const handleNextPart = () => {
    if (currentPart < parts.length - 1) {
      setCurrentPart(currentPart + 1);
      setRecordingTime(0);
      setIsRecording(false);
      if (currentPart + 1 === 1) {
        // Part 2
        setIsPrepTime(true);
        setPrepTimeLeft(parts[1].cueCard!.prepTime);
      }
    } else {
      navigate('/results/latest');
    }
  };
  const part = parts[currentPart];
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/practice')}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Speaking Practice
            </h1>
            <p className="text-slate-500">Full Simulation</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2">
          {parts.map((p, idx) =>
          <div key={p.id} className="flex items-center">
              <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${completedParts.includes(idx) ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : currentPart === idx ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'}`}>
              
                {completedParts.includes(idx) ?
              <CheckCircle2 className="w-5 h-5" /> :

              idx + 1
              }
              </div>
              {idx < parts.length - 1 &&
            <div
              className={`w-8 h-1 mx-1 rounded-full ${completedParts.includes(idx) ? 'bg-emerald-100 dark:bg-emerald-500/20' : 'bg-slate-100 dark:bg-slate-800'}`} />

            }
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        {/* Part Header */}
        <div className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 p-6 text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
            {part.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Estimated time: {part.duration}
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 flex flex-col items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPart}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -20
              }}
              className="w-full max-w-2xl">
              
              {currentPart === 1 ?
              // Part 2: Cue Card
              <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl p-8 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                    {part.cueCard!.topic}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-4">
                    You should say:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 mb-6">
                    {part.cueCard!.points.map((point, i) =>
                  <li key={i}>{point}</li>
                  )}
                  </ul>

                  {isPrepTime &&
                <div className="mt-6 p-4 bg-white dark:bg-slate-800 rounded-lg border border-amber-200 dark:border-amber-500/30 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-medium">
                        <AlertCircle className="w-5 h-5" />
                        Preparation Time
                      </div>
                      <div className="font-mono text-xl font-bold text-amber-700 dark:text-amber-400">
                        00:{prepTimeLeft.toString().padStart(2, '0')}
                      </div>
                    </div>
                }
                </div> :

              // Parts 1 & 3: Questions
              <div className="space-y-6">
                  {part.questions!.map((q, i) =>
                <div
                  key={i}
                  className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                  
                      <p className="text-lg font-medium text-slate-900 dark:text-white">
                        {q}
                      </p>
                    </div>
                )}
                </div>
              }
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Recording Controls */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900 flex flex-col items-center">
          {/* Waveform Animation (Fake) */}
          <div className="h-16 flex items-center justify-center gap-1 mb-6 w-full max-w-md">
            {[...Array(30)].map((_, i) =>
            <motion.div
              key={i}
              className={`w-1.5 rounded-full ${isRecording ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'}`}
              animate={
              isRecording ?
              {
                height: [10, Math.random() * 40 + 10, 10]
              } :
              {
                height: 4
              }
              }
              transition={
              isRecording ?
              {
                duration: 0.5,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.05
              } :
              {}
              } />

            )}
          </div>

          <div className="flex items-center justify-between w-full max-w-md">
            <div className="font-mono text-xl font-bold text-slate-700 dark:text-slate-300 w-20">
              {formatTime(recordingTime)}
            </div>

            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isPrepTime}
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all ${isPrepTime ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : isRecording ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
              
              {isRecording ?
              <Square className="w-6 h-6 fill-current" /> :

              <Mic className="w-7 h-7" />
              }
            </button>

            <div className="w-20 flex justify-end">
              {completedParts.includes(currentPart) && !isRecording &&
              <button
                onClick={handleNextPart}
                className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                
                  {currentPart === parts.length - 1 ? 'Finish' : 'Next'}{' '}
                  <ChevronRight className="w-5 h-5" />
                </button>
              }
            </div>
          </div>

          <p className="text-sm text-slate-500 mt-4 h-5">
            {isPrepTime ?
            'Take notes. Recording will start automatically.' :
            isRecording ?
            'Recording in progress...' :
            completedParts.includes(currentPart) ?
            'Ready for next part.' :
            'Click to start recording your answer.'}
          </p>
        </div>
      </div>
    </div>);

}